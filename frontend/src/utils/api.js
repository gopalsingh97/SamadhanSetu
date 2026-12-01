
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('samadhanSetuToken');

  const cleanPath = `/${path.replace(/^\/+/, '')}`;

  const response = await fetch(`${API_URL}${cleanPath}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export function saveSession(data) {
  localStorage.setItem('samadhanSetuToken', data.token);
  localStorage.setItem('samadhanSetuUser', JSON.stringify(data.user));
  window.dispatchEvent(new Event('auth-changed'));
}

export function clearSession() {
  localStorage.removeItem('samadhanSetuToken');
  localStorage.removeItem('samadhanSetuUser');
  window.dispatchEvent(new Event('auth-changed'));
}

export function getSessionUser() {
  try {
    return JSON.parse(
      localStorage.getItem('samadhanSetuUser') || 'null'
    );
  } catch {
    return null;
  }
}
