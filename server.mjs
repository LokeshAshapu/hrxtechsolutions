import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import next from 'next';
import { Server as SocketIOServer } from 'socket.io';

const require = createRequire(import.meta.url);
const dotenv = require('dotenv');

const explicitPort = process.env.PORT;

// Load HRX env and ProctorGuard backend env
dotenv.config({ path: path.join(process.cwd(), '.env.local') });
dotenv.config({ path: path.join(process.cwd(), 'proctorguard', 'backend', '.env') });

const dev = !process.argv.includes('--prod') && process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || 'localhost';
const port = parseInt(explicitPort || '3000', 10);

const nextApp = next({ dev, hostname, port });
const handle = nextApp.getRequestHandler();

// Load compiled ProctorGuard Express app and Socket.IO setup
const proctorBackendApp = require('./proctorguard/backend/dist/app.js').default;
const { setupSockets } = require('./proctorguard/backend/dist/sockets/proctorSocket.js');
const prisma = require('./proctorguard/backend/dist/lib/prisma.js').default;

nextApp.prepare().then(async () => {
  try {
    await prisma.$connect();
    console.log('[PostgreSQL] Connected shared Prisma + ProctorGuard database');
  } catch (err) {
    console.warn('[PostgreSQL] Warning: could not connect to Prisma DB:', err?.message || err);
  }

  const server = http.createServer((req, res) => {
    const url = req.url || '/';

    // Route ProctorGuard backend API endpoints on the SAME port (keep /api/submit on Next.js)
    const isProctorApi =
      url.startsWith('/api/') && !url.startsWith('/api/submit');

    if (isProctorApi) {
      return proctorBackendApp(req, res);
    }

    return handle(req, res);
  });

  // Attach Socket.IO to the SAME HTTP server & port
  const io = new SocketIOServer(server, {
    cors: {
      origin: true,
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      credentials: true,
    },
  });

  setupSockets(io);

  const listenOnPort = (targetPort) => {
    server.once('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        console.warn(`⚠ Port ${targetPort} is in use, trying ${targetPort + 1}...`);
        listenOnPort(targetPort + 1);
      } else {
        throw err;
      }
    });
    server.listen(targetPort, hostname, () => {
      console.log(`> HRX Unified Portal + ProctorGuard running on http://${hostname}:${targetPort} (SINGLE PORT)`);
    });
  };

  listenOnPort(port);
});
