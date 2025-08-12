import mongoose from 'mongoose';
import app from './app.js';
import { PORT, MONGO_URI } from './config.js';
import { createHttpServer } from './server.js';

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { dbName: undefined });
    // dbName can be included in URI; leaving undefined uses database name from URI
    const { httpServer } = createHttpServer(app);
    httpServer.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();

