import { createServer } from 'http';
import { Server } from 'socket.io';
import { FRONTEND_URL } from './config.js';
import { initializeSocket } from './socket.js';

let ioInstance = null;

export function createHttpServer(app) {
  const httpServer = createServer(app);
  ioInstance = new Server(httpServer, {
    cors: { origin: true, methods: ['GET', 'POST'], credentials: true }, // Allow all origins
  });
  initializeSocket(ioInstance);
  return { httpServer, io: ioInstance };
}

export function getIO() {
  return ioInstance;
}

