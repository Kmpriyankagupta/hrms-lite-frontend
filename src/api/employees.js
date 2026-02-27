import { API_BASE } from '../config';
import { normalizeApiError } from './errors';

const EMPLOYEES = `${API_BASE}/employees`;

/**
 * @returns {Promise<{ data?: Array<{ id: string, employeeId: string, fullName: string, email: string, department: string }>, error?: string }>}
 */
export async function fetchEmployees() {
  try {
    const res = await fetch(EMPLOYEES);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: data.message || data.detail || `Error ${res.status}` };
    }
    return { data: Array.isArray(data) ? data : data.employees ?? [] };
  } catch (err) {
    const { message } = normalizeApiError(err, 'Failed to fetch employees');
    return { error: message };
  }
}

/**
 * @param {{ employeeId: string, fullName: string, email: string, department: string }} payload
 * @returns {Promise<{ data?: object, error?: string }>}
 */
export async function createEmployee(payload) {
  try {
    const res = await fetch(EMPLOYEES, {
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
    const { message } = normalizeApiError(err, 'Failed to add employee');
    return { error: message };
  }
}

/**
 * @param {string} id - employee id (backend identifier)
 * @param {{ employeeId?: string, fullName?: string, email?: string, department?: string }} payload
 * @returns {Promise<{ data?: object, error?: string }>}
 */
export async function updateEmployee(id, payload) {
  try {
    const res = await fetch(`${EMPLOYEES}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: data.message || data.detail || `Error ${res.status}` };
    }
    return { data };
  } catch (err) {
    const { message } = normalizeApiError(err, 'Failed to update employee');
    return { error: message };
  }
}

/**
 * @param {string} id - employee id (backend identifier)
 * @returns {Promise<{ error?: string }>}
 */
export async function deleteEmployee(id) {
  try {
    const res = await fetch(`${EMPLOYEES}/${id}`, { method: 'DELETE' });
    if (res.ok) return {};
    const data = await res.json().catch(() => ({}));
    return { error: data.message || data.detail || `Error ${res.status}` };
  } catch (err) {
    const { message } = normalizeApiError(err, 'Failed to delete employee');
    return { error: message };
  }
}
