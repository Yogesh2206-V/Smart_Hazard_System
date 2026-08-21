import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import incidentRoutes from './routes/incidentRoutes.js';
import { verifyDatabaseConnection } from './config/db.js';
import { validateSecurityConfiguration } from './config/security.js';

const app = express();
const httpServer = createServer(app);
const clientOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim());
const io = new Server(httpServer, {
  cors: { origin: clientOrigins },
});
const port = Number(process.env.PORT || 5000);

app.use(cors({ origin: clientOrigins }));
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'Smart Multi-Hazard Backend Running',
  });
});
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/incidents', incidentRoutes);
app.use((error, _request, response, _next) => { console.error(error); response.status(500).json({ success: false, message: 'An unexpected server error occurred.' }); });

io.on('connection', (socket) => {
  console.log(`Dashboard connected: ${socket.id}`);
  socket.on('disconnect', () => console.log(`Dashboard disconnected: ${socket.id}`));
});

async function startServer() {
  validateSecurityConfiguration();
  await verifyDatabaseConnection();
  httpServer.listen(port, () => {
    console.log(`Smart Multi-Hazard API listening on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
});
