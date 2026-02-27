import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmployeeForm({ onSubmit, loading, error: submitError }) {
  const [employeeId, setEmployeeId] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!employeeId.trim()) next.employeeId = 'Employee ID is required';
    if (!fullName.trim()) next.fullName = 'Full name is required';
    if (!email.trim()) next.email = 'Email address is required';
    else if (!EMAIL_REGEX.test(email)) next.email = 'Please enter a valid email address';
    if (!department.trim()) next.department = 'Department is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      employeeId: employeeId.trim(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      department: department.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="card__header">
        Add Employee
      </div>
      <div className="card__body">
        {submitError && (
          <div className="state-error mb-md">
            <p className="state-error__message">{submitError}</p>
          </div>
        )}
        <div className="form-group">
          <label className="form-label" htmlFor="emp-id">Employee ID</label>
          <input
            id="emp-id"
            type="text"
            className={`form-input ${errors.employeeId ? 'form-input--error' : ''}`}
            placeholder="e.g. EMP001"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            disabled={loading}
          />
          {errors.employeeId && <p className="form-error">{errors.employeeId}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="full-name">Full Name</label>
          <input
            id="full-name"
            type="text"
            className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
            placeholder="e.g. Jane Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={loading}
          />
          {errors.fullName && <p className="form-error">{errors.fullName}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            className={`form-input ${errors.email ? 'form-input--error' : ''}`}
            placeholder="jane@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="department">Department</label>
          <input
            id="department"
            type="text"
            className={`form-input ${errors.department ? 'form-input--error' : ''}`}
            placeholder="e.g. Engineering"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            disabled={loading}
          />
          {errors.department && <p className="form-error">{errors.department}</p>}
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Adding…' : 'Add Employee'}
          </button>
        </div>
      </div>
    </form>
  );
}
