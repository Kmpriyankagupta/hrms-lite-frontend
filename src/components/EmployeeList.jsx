import { LoadingState } from './LoadingState';
import { EmptyState } from './EmptyState';
import { ErrorMessage } from './ErrorMessage';

export function EmployeeList({ employees, loading, error, onRetry, onDelete, deletingId }) {
  if (loading) return <LoadingState message="Loading employees…" />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;
  if (!employees?.length) {
    return (
      <EmptyState
        icon="👥"
        title="No employees yet"
        description="Add your first employee using the form on the left."
      />
    );
  }

  return (
    <div className="card">
      <div className="card__header">All Employees</div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Email Address</th>
              <th>Department</th>
              <th style={{ width: 100 }}></th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id ?? emp.employeeId}>
                <td>{emp.employeeId}</td>
                <td>{emp.fullName}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <div className="table-actions">
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={() => onDelete(emp.id ?? emp.employeeId)}
                      disabled={deletingId === (emp.id ?? emp.employeeId)}
                    >
                      {deletingId === (emp.id ?? emp.employeeId) ? 'Deleting…' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
