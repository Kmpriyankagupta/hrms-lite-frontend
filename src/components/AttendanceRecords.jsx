import { useState, useMemo, useEffect } from 'react';
import { fetchAttendanceByEmployee } from '../api/attendance';
import { LoadingState } from './LoadingState';
import { EmptyState } from './EmptyState';

export function AttendanceRecords({ employees, attendance = [], useBackend = false, refreshKey = 0 }) {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [fetchedRecords, setFetchedRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!useBackend || !selectedEmployeeId) {
      setFetchedRecords([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchAttendanceByEmployee(selectedEmployeeId)
      .then(({ data, error }) => {
        if (cancelled) return;
        setLoading(false);
        setFetchedRecords(error ? [] : (data || []));
      });
    return () => { cancelled = true; };
  }, [useBackend, selectedEmployeeId, refreshKey]);

  const records = useMemo(() => {
    let list;
    if (useBackend) list = [...fetchedRecords];
    else if (!selectedEmployeeId) list = [];
    else list = attendance.filter((a) => a.employeeId === selectedEmployeeId);
    list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (filterDateFrom) list = list.filter((r) => (r.date || '') >= filterDateFrom);
    if (filterDateTo) list = list.filter((r) => (r.date || '') <= filterDateTo);
    return list;
  }, [useBackend, selectedEmployeeId, attendance, fetchedRecords, filterDateFrom, filterDateTo]);

  const presentCount = records.filter((r) => r.status === 'Present').length;
  const hasEmployees = employees && employees.length > 0;

  return (
    <div className="card">
      <div className="card__header">View Attendance</div>
      <div className="card__body">
        {!hasEmployees ? (
          <EmptyState
            description="Add employees first, then select one to view attendance."
          />
        ) : (
          <>
            <div className="form-group">
              <label className="form-label" htmlFor="view-emp">Select Employee</label>
              <select
                id="view-emp"
                className="form-select form-input"
                value={selectedEmployeeId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
              >
                <option value="">Choose employee</option>
                {employees.map((emp) => (
                  <option key={emp.id ?? emp.employeeId} value={emp.employeeId}>
                    {emp.fullName} ({emp.employeeId})
                  </option>
                ))}
              </select>
            </div>
            {selectedEmployeeId && (
              <>
                <div className="form-group" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', alignItems: 'flex-end' }}>
                  <div style={{ minWidth: 140 }}>
                    <label className="form-label" htmlFor="filter-date-from">From date</label>
                    <input
                      id="filter-date-from"
                      type="date"
                      className="form-input"
                      value={filterDateFrom}
                      onChange={(e) => setFilterDateFrom(e.target.value)}
                    />
                  </div>
                  <div style={{ minWidth: 140 }}>
                    <label className="form-label" htmlFor="filter-date-to">To date</label>
                    <input
                      id="filter-date-to"
                      type="date"
                      className="form-input"
                      value={filterDateTo}
                      onChange={(e) => setFilterDateTo(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => { setFilterDateFrom(''); setFilterDateTo(''); }}
                  >
                    Clear filter
                  </button>
                </div>
              </>
            )}
            {selectedEmployeeId && (
              <>
                {useBackend && loading && <LoadingState message="Loading attendance…" />}
                {(!useBackend || !loading) && (
                  <>
                    <p className="mb-md" style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                      Total present days: <strong>{presentCount}</strong>
                    </p>
                    {records.length === 0 ? (
                      <EmptyState
                        icon="📅"
                        title="No attendance records"
                        description={
                          filterDateFrom || filterDateTo
                            ? 'No records in the selected date range. Try changing or clearing the filter.'
                            : 'Mark attendance for this employee to see records here.'
                        }
                      />
                    ) : (
                      <div className="table-wrap">
                        <table className="table">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {records.map((r) => (
                              <tr key={r.id ?? `${r.employeeId}-${r.date}`}>
                                <td>{r.date}</td>
                                <td>
                                  <span className={`badge badge--${r.status === 'Present' ? 'present' : 'absent'}`}>
                                    {r.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
