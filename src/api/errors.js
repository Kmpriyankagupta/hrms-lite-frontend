import { API_BASE } from '../config';

/**
 * Convert generic network/API errors into a user-friendly message.
 * @param {Error} err
 * @param {string} fallback
 * @returns {{ message: string, isConnectionError: boolean }}
 */
export function normalizeApiError(err, fallback = 'Something went wrong') {
  const msg = err?.message || '';
  const isConnectionError =
    msg === 'Failed to fetch' ||
    msg.includes('NetworkError') ||
    msg.includes('Load failed') ||
    msg.includes('network');

  if (isConnectionError) {
    return {
      message: 'Could not connect to the server. Make sure the backend is running and try again.',
      isConnectionError: true,
    };
  }
  return { message: msg || fallback, isConnectionError: false };
}

export function getBackendUrl() {
  try {
    return API_BASE.replace(/\/api\/?$/, '') || API_BASE;
  } catch {
    return '';
  }
}
