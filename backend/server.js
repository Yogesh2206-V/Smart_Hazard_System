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

// ===============================
// Environment Configuration
// ===============================

const port = Number(process.env.PORT || 5000);

const clientOrigins = (
  process.env.CLIENT_ORIGIN ||
  'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// ===============================
// CORS
// ===============================

app.use(
  cors({
    origin: clientOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
);

// ===============================
// Middleware
// ===============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// Health Check
// ===============================

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'Smart Multi-Hazard Backend Running',
    environment: process.env.NODE_ENV || 'development',
  });
});

// ===============================
// API Routes
// ===============================

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/incidents', incidentRoutes);

// ===============================
// 404 Handler
// ===============================

app.use((_request, response) => {
  response.status(404).json({
    success: false,
    message: 'API route not found',
  });
});

// ===============================
// Global Error Handler
// ===============================

app.use((error, _request, response, _next) => {
  console.error('Server Error:', error);

  response.status(error.status || 500).json({
    success: false,
    message:
      error.message || 'An unexpected server error occurred.',
  });
});

// ===============================
// Socket.IO
// ===============================

const io = new Server(httpServer, {
  cors: {
    origin: clientOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log(`Dashboard connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Dashboard disconnected: ${socket.id}`);
  });
});

// ===============================
// Start Server
// ===============================

async function startServer() {
  try {
    console.log('Starting Smart Multi-Hazard Backend...');

    // Validate required security configuration
    validateSecurityConfiguration();

    // Verify database connection
    await verifyDatabaseConnection();

    // Render requires the server to listen on process.env.PORT
    httpServer.listen(port, '0.0.0.0', () => {
      console.log(
        `Smart Multi-Hazard API listening on port ${port}`
      );
    });
  } catch (error) {
    console.error(
      'Backend startup failed:',
      error.message
    );

    process.exit(1);
  }
}

startServer();