/**
 * API base URL. Set VITE_API_BASE in .env when using a backend.
 */
export const API_BASE =
  import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

/** When true, use backend API; API errors are never shown in the UI. */
export const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true';
