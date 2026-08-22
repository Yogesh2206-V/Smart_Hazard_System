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

const port = Number(process.env.PORT || 5000);

// ========================================
// CORS CONFIGURATION
// ========================================

const clientOrigins = (
  process.env.CLIENT_ORIGIN ||
  'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

console.log('Allowed CORS origins:', clientOrigins);

// ========================================
// CORS
// ========================================

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without Origin header
      // such as Postman, curl, Render health checks, etc.
      if (!origin) {
        return callback(null, true);
      }

      if (clientOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn(`CORS blocked origin: ${origin}`);
      return callback(new Error('Not allowed by CORS'));
    },

    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    allowedHeaders: [
      'Content-Type',
      'Authorization',
    ],

    credentials: true,
  })
);

// ========================================
// MIDDLEWARE
// ========================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// ROOT ROUTE
// ========================================

app.get('/', (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'Smart Multi-Hazard Backend is running',
    health: '/api/health',
  });
});

// ========================================
// HEALTH CHECK
// ========================================

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'Smart Multi-Hazard Backend Running',
    environment: process.env.NODE_ENV || 'development',
  });
});

// ========================================
// API ROUTES
// ========================================

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/incidents', incidentRoutes);

// ========================================
// 404 HANDLER
// ========================================

app.use((_request, response) => {
  response.status(404).json({
    success: false,
    message: 'API route not found',
  });
});

// ========================================
// GLOBAL ERROR HANDLER
// ========================================

app.use((error, _request, response, _next) => {
  console.error('Server Error:', error);

  response.status(error.status || 500).json({
    success: false,
    message: error.message || 'An unexpected server error occurred.',
  });
});

// ========================================
// SOCKET.IO
// ========================================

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

// ========================================
// START SERVER
// ========================================

async function startServer() {
  try {
    console.log('========================================');
    console.log('Starting Smart Multi-Hazard Backend...');
    console.log('========================================');

    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Port: ${port}`);

    validateSecurityConfiguration();

    await verifyDatabaseConnection();

    httpServer.listen(port, '0.0.0.0', () => {
      console.log('========================================');
      console.log(`Smart Multi-Hazard API running on port ${port}`);
      console.log(`Health check: /api/health`);
      console.log('========================================');
    });
  } catch (error) {
    console.error('========================================');
    console.error('Backend startup failed:');
    console.error(error);
    console.error('========================================');

    process.exit(1);
  }
}

startServer();