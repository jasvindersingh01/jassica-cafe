const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { connectDB } = require('./config/db');
const { initEmailTransporter } = require('./services/emailService');

const reservationRoutes = require('./routes/reservations');
const menuRoutes = require('./routes/menu');
const adminRoutes = require('./routes/admin');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

// Trust reverse proxy in production (Render, Vercel, Cloudflare)
app.set('trust proxy', 1);

// Connect to Database (MongoDB or embedded fallback)
connectDB().then(() => {
  const { seedDatabase } = require('./scripts/seed');
  seedDatabase().catch(e => console.warn('Auto seed check skipped:', e.message));
});

// Initialize email subsystem
initEmailTransporter().catch(err => console.warn('[Email] Warning:', err.message));

// Enhanced CORS setup for Vercel frontend & local dev
const allowedOrigins = [
  'https://jassica-cafe.vercel.app',
  process.env.FRONTEND_URL,
  'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:5000',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5000'
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (
      allowedOrigins.includes(origin) ||
      origin.endsWith('.vercel.app') ||
      origin.includes('localhost') ||
      process.env.NODE_ENV !== 'production'
    ) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.options('*', cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global Rate Limiting
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: { success: false, message: 'Too many requests from this IP, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use(generalLimiter);

// Specific stricter rate limiting for reservations & admin login
const reservationLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 50,
  message: { success: false, message: 'Too many reservation attempts. Please wait a few minutes before trying again.' }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { success: false, message: 'Too many login attempts. Please try again after 15 minutes.' }
});

// Mount API Routes
app.use('/api/reservations', reservationLimiter, reservationRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/admin/login', loginLimiter);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    app: 'JASSICA Cafe Backend API',
    time: new Date().toISOString()
  });
});

// Serve frontend static build if built
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[API Error]:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'An unexpected server error occurred'
  });
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  JASSICA CAFE PRODUCTION SERVER RUNNING ON PORT ${PORT}`);
    console.log(`  Frontend & API: http://localhost:${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`======================================================\n`);
  });
}

module.exports = app;
