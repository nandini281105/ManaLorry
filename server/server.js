const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const logger = require('./src/logger');
const { register } = require('./src/monitoring');

const db = require('./db');

// JWT auth middleware
const { verifyToken } = require('./middleware/authMiddleware');

// Cleaner routes (protected)
const cleanerRouter = require('./routes/cleaner');

const app = express();

/* ---------- Middleware ---------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('HTTP Request', {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      durationMs: duration,
    });
  });
  next();
});

/* ---------- Static uploads ---------- */
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* ---------- API Routes ---------- */
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/drivers', require('./routes/driverRoutes'));
app.use('/api/lorries', require('./routes/lorryRoutes'));
app.use('/api/trips', require('./routes/tripRoutes'));

// Cleaner routes – protected by JWT
app.use('/api/cleaner', verifyToken, cleanerRouter);

/* ---------- Metrics ---------- */
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

/* ---------- Serve React build in production ---------- */
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '..', 'client', 'build');
  app.use(express.static(clientBuildPath));

  // For any route not starting with /api/, send back index.html
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ message: 'Route not found' });
    }
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

/* ---------- Root health ---------- */
app.get('/', (req, res) => {
  res.json({
    status: 'running',
    message: '🚛 Mana Lorry Backend API is Running',
    version: '1.0.0',
  });
});

/* ---------- 404 Handler ---------- */
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

/* ---------- Global error handler ---------- */
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Mana Lorry Server running on http://localhost:${PORT}`);
});

