const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function register(name, email, password) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) throw new Error((await res.json()).error || 'Register failed');
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error((await res.json()).error || 'Login failed');
  return res.json();
}

export async function getMe() {
  const res = await fetch(`${API_BASE}/api/users/me`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

export async function listOthers() {
  const res = await fetch(`${API_BASE}/api/users`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error('Failed to list users');
  return res.json();
}

