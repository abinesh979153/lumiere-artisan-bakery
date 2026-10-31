import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  }[dbState] || 'unknown';

  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    brand: 'LUMIÈRE — Artisan Bakery',
    version: '2.0.0-fullstack',
    environment: process.env.NODE_ENV || 'development',
    database: {
      status: dbStatus,
      connected: dbState === 1,
    },
    paymentGateway: 'Razorpay Sandbox (Test Mode Active)',
  });
});

export default router;
