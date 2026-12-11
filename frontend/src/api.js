// Where the API server is. The build for PythonAnywhere sets
// VITE_API_URL to the deployed server; locally, use ./local.sh's port.
export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Numbers with thousands separators, e.g. 740,133:
export const whole = (n) => (n ?? 0).toLocaleString('en-US');

// GET a path on the API server and return its JSON;
// throws an Error naming the HTTP status if the request fails.
export async function getJson(path) {
  const resp = await fetch(`${API_URL}${path}`);
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status}`);
  }
  return resp.json();
}
