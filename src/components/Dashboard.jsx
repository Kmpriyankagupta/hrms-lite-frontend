import { useMemo } from 'react';
import { LoadingState } from './LoadingState';
import { EmptyState } from './EmptyState';

export function Dashboard({ employees = [], attendance = [], employeesLoading, useBackend }) {
  const summary = useMemo(() => {
    const totalEmployees = employees.length;
    if (useBackend) {
      return { totalEmployees, totalRecords: 0, totalPresent: 0, presentByEmployee: [] };
    }
    const totalRecords = attendance.length;
    const totalPresent = attendance.filter((a) => a.status === 'Present').length;
    const totalAbsent = totalRecords - totalPresent;
    const byEmployee = {};
    attendance.forEach((a) => {
      if (!byEmployee[a.employeeId]) byEmployee[a.employeeId] = { present: 0, absent: 0 };
      if (a.status === 'Present') byEmployee[a.employeeId].present += 1;
      else byEmployee[a.employeeId].absent += 1;
    });
    const presentByEmployee = employees.map((emp) => ({
      employeeId: emp.employeeId,
      fullName: emp.fullName,
      present: byEmployee[emp.employeeId]?.present ?? 0,
      absent: byEmployee[emp.employeeId]?.absent ?? 0,
    }));
    return {
      totalEmployees,
      totalRecords,
      totalPresent,
      totalAbsent,
      presentByEmployee,
    };
  }, [employees, attendance, useBackend]);

  if (employeesLoading) {
    return <LoadingState message="Loading dashboard…" />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard__cards">
        <div className="stat-card">
          <div className="stat-card__value">{summary.totalEmployees}</div>
          <div className="stat-card__label">Total Employees</div>
        </div>
        {!useBackend && (
          <>
            <div className="stat-card stat-card--success">
              <div className="stat-card__value">{summary.totalPresent}</div>
              <div className="stat-card__label">Present Days (all)</div>
            </div>
            <div className="stat-card stat-card--muted">
              <div className="stat-card__value">{summary.totalRecords}</div>
              <div className="stat-card__label">Attendance Records</div>
            </div>
          </>
        )}
      </div>
      {useBackend && (
        <p className="dashboard__hint">
          View attendance records per employee in the <strong>Attendance</strong> tab.
        </p>
      )}
      {!useBackend && summary.presentByEmployee?.length > 0 && (
        <div className="card mt-lg">
          <div className="card__header">Present days per employee</div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Present</th>
                  <th>Absent</th>
                </tr>
              </thead>
              <tbody>
                {summary.presentByEmployee.map((row) => (
                  <tr key={row.employeeId}>
                    <td>{row.employeeId}</td>
                    <td>{row.fullName}</td>
                    <td>{row.present}</td>
                    <td>{row.absent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {!useBackend && summary.totalEmployees === 0 && (
        <EmptyState
          icon="📊"
          title="No data yet"
          description="Add employees and mark attendance to see the dashboard summary here."
        />
      )}
    </div>
  );
}
