import { API_BASE } from '../config';
import { normalizeApiError } from './errors';

const ATTENDANCE = `${API_BASE}/attendance`;

/**
 * @param {string} employeeId - employee id to fetch attendance for
 * @returns {Promise<{ data?: Array<{ id: string, employeeId: string, date: string, status: string }>, error?: string }>}
 */
export async function fetchAttendanceByEmployee(employeeId) {
  if (!employeeId) return { data: [] };
  try {
    const res = await fetch(`${ATTENDANCE}?employeeId=${encodeURIComponent(employeeId)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: data.message || data.detail || `Error ${res.status}`, data: [] };
    }
    const list = Array.isArray(data) ? data : data.records ?? [];
    return { data: list };
  } catch (err) {
    const { message } = normalizeApiError(err, 'Failed to fetch attendance');
    return { error: message, data: [] };
  }
}

/**
 * @param {{ employeeId: string, date: string, status: 'Present' | 'Absent' }} payload
 * @returns {Promise<{ data?: object, error?: string }>}
 */
export async function markAttendance(payload) {
  try {
    const res = await fetch(ATTENDANCE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: data.message || data.detail || `Error ${res.status}` };
    }
    return { data };
  } catch (err) {
    const { message } = normalizeApiError(err, 'Failed to mark attendance');
    return { error: message };
  }
}
