const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

export async function getConversation(withUserId) {
  const res = await fetch(`${API_BASE}/api/messages?with=${withUserId}`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error('Failed to fetch messages');
  return res.json();
}

export async function sendMessage(to, content) {
  const res = await fetch(`${API_BASE}/api/messages`, {
    method: 'POST',
    headers: { ...authHeaders() },
    body: JSON.stringify({ to, content }),
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
}

