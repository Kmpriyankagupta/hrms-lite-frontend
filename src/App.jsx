import { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeList } from './components/EmployeeList';
import { AttendanceForm } from './components/AttendanceForm';
import { AttendanceRecords } from './components/AttendanceRecords';
import { USE_BACKEND } from './config';
import { fetchEmployees, createEmployee, deleteEmployee } from './api/employees';
import { markAttendance } from './api/attendance';

const STORAGE_KEY_EMPLOYEES = 'hrms-lite-employees';
const STORAGE_KEY_ATTENDANCE = 'hrms-lite-attendance';

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

export default function App() {
  const [nav, setNav] = useState(() => {
    const hash = (window.location.hash || '').replace(/^#/, '');
    if (hash === 'attendance') return 'attendance';
    if (hash === 'employees') return 'employees';
    if (hash === 'dashboard') return 'dashboard';
    return 'dashboard';
  });
  const [employees, setEmployees] = useState(() =>
    USE_BACKEND ? [] : loadFromStorage(STORAGE_KEY_EMPLOYEES, [])
  );
  const [attendance, setAttendance] = useState(() =>
    USE_BACKEND ? [] : loadFromStorage(STORAGE_KEY_ATTENDANCE, [])
  );
  const [employeesLoading, setEmployeesLoading] = useState(USE_BACKEND);
  const [employeesError, setEmployeesError] = useState(null);
  const [addError, setAddError] = useState(null);
  const [addLoading, setAddLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [attendanceSubmitLoading, setAttendanceSubmitLoading] = useState(false);
  const [attendanceRefreshKey, setAttendanceRefreshKey] = useState(0);
  const [attendanceError, setAttendanceError] = useState(null);

  const loadEmployees = useCallback(async () => {
    if (!USE_BACKEND) return;
    setEmployeesLoading(true);
    setEmployeesError(null);
    const { data, error } = await fetchEmployees();
    setEmployeesLoading(false);
    if (!error) {
      setEmployees(data ?? []);
      setEmployeesError(null);
    } else {
      setEmployees([]);
      setEmployeesError(error);
    }
  }, []);

  useEffect(() => {
    if (USE_BACKEND) loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    if (!USE_BACKEND) saveToStorage(STORAGE_KEY_EMPLOYEES, employees);
  }, [employees]);

  useEffect(() => {
    if (!USE_BACKEND) saveToStorage(STORAGE_KEY_ATTENDANCE, attendance);
  }, [attendance]);

  useEffect(() => {
    const handler = (e) => {
      const next = e.detail || 'dashboard';
      setNav(next);
      window.location.hash = next || 'dashboard';
    };
    const onHashChange = () => {
      const hash = (window.location.hash || '').replace(/^#/, '');
      setNav(hash === 'attendance' ? 'attendance' : hash === 'employees' ? 'employees' : 'dashboard');
    };
    window.addEventListener('hrms-nav', handler);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hrms-nav', handler);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const handleSaveEmployee = async (payload) => {
    setAddError(null);

    if (USE_BACKEND) {
      setAddLoading(true);
      const { error } = await createEmployee(payload);
      setAddLoading(false);
      if (error) setAddError(error);
      else await loadEmployees();
      return;
    }

    const exists = employees.some(
      (e) => e.employeeId.toLowerCase() === payload.employeeId.trim().toLowerCase()
    );
    if (exists) {
      setAddError('An employee with this Employee ID already exists.');
      return;
    }
    setEmployees((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        employeeId: payload.employeeId.trim(),
        fullName: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        department: payload.department.trim(),
      },
    ]);
  };

  const handleDeleteEmployee = async (id) => {
    if (USE_BACKEND) {
      setDeletingId(id);
      const { error } = await deleteEmployee(id);
      setDeletingId(null);
      if (!error) await loadEmployees();
      return;
    }
    const employee = employees.find((e) => e.id === id);
    if (employee) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      setAttendance((prev) => prev.filter((a) => a.employeeId !== employee.employeeId));
    }
  };

  const handleMarkAttendance = async (payload) => {
    setAttendanceError(null);
    if (USE_BACKEND) {
      setAttendanceSubmitLoading(true);
      const { error } = await markAttendance(payload);
      setAttendanceSubmitLoading(false);
      if (error) setAttendanceError(error);
      else setAttendanceRefreshKey((k) => k + 1);
      return;
    }
    setAttendance((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        employeeId: payload.employeeId,
        date: payload.date,
        status: payload.status,
      },
    ]);
  };

  return (
    <Layout navActive={nav}>
      {nav === 'dashboard' && (
        <>
          <h2 className="section-title">Dashboard</h2>
          <Dashboard
            employees={employees}
            attendance={attendance}
            employeesLoading={employeesLoading}
            useBackend={USE_BACKEND}
          />
        </>
      )}
      {nav === 'employees' && (
        <>
          <h2 className="section-title">Employee Management</h2>
          <div className="page-grid">
            <div>
              <EmployeeForm
                onSubmit={handleSaveEmployee}
                loading={addLoading}
                error={addError}
              />
            </div>
            <div>
              <EmployeeList
                employees={employees}
                loading={employeesLoading}
                error={employeesError}
                onRetry={loadEmployees}
                onDelete={handleDeleteEmployee}
                deletingId={deletingId}
              />
            </div>
          </div>
        </>
      )}
      {nav === 'attendance' && (
        <>
          <h2 className="section-title">Attendance Management</h2>
          <div className="page-grid">
            <div>
              <AttendanceForm
                employees={employees}
                onSubmit={handleMarkAttendance}
                loading={attendanceSubmitLoading}
                error={attendanceError}
              />
            </div>
            <div>
              <AttendanceRecords
                employees={employees}
                attendance={attendance}
                useBackend={USE_BACKEND}
                refreshKey={attendanceRefreshKey}
              />
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
