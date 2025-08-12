import { io } from 'socket.io-client';

export function createSocket(token, apiBase) {
  const url = apiBase || (import.meta.env.VITE_API_BASE || 'http://localhost:4000');
  const socket = io(url, {
    transports: ['websocket'],
    auth: { token },
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 500,
  });
  return socket;
}

