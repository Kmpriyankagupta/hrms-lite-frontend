import { useState } from 'react';

function todayISO() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function AttendanceForm({ employees, onSubmit, loading, error: submitError }) {
  const [employeeId, setEmployeeId] = useState('');
  const [date, setDate] = useState(todayISO());
  const [status, setStatus] = useState('Present');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!hasEmployees) next.employeeId = 'Add at least one employee first (Employees tab).';
    else if (!employeeId) next.employeeId = 'Please select an employee';
    if (!date.trim()) next.date = 'Date is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      employeeId: employeeId.trim(),
      date: date.trim(),
      status: status,
    });
  };

  const hasEmployees = employees && employees.length > 0;

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="card__header">Mark Attendance</div>
      <div className="card__body">
        {submitError && (
          <div className="state-error mb-md">
            <p className="state-error__message">{submitError}</p>
          </div>
        )}
        {!hasEmployees && (
          <p className="form-error mb-md">Add at least one employee before marking attendance.</p>
        )}
        <div className="form-group">
          <label className="form-label" htmlFor="att-employee">Employee</label>
          <select
            id="att-employee"
            className={`form-select form-input ${errors.employeeId ? 'form-input--error' : ''}`}
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            disabled={loading}
          >
            <option value="">Select employee</option>
            {(employees || []).map((emp) => (
              <option key={emp.id ?? emp.employeeId} value={emp.employeeId}>
                {emp.fullName} ({emp.employeeId})
              </option>
            ))}
          </select>
          {errors.employeeId && <p className="form-error">{errors.employeeId}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="att-date">Date</label>
          <input
            id="att-date"
            type="date"
            className={`form-input ${errors.date ? 'form-input--error' : ''}`}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={loading}
          />
          {errors.date && <p className="form-error">{errors.date}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="att-status">Status</label>
          <select
            id="att-status"
            className="form-select form-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={loading}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Mark Attendance'}
        </button>
      </div>
    </form>
  );
}
