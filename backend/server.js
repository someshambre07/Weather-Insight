require('dotenv').config();
const express = require('express');
const cors = require('cors');

const weatherRouter = require('./src/routes/weather');

const app = express();

// Config
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
});

// Routes
app.use('/api/weather', weatherRouter);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource does not exist'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: 'InternalServerError',
    message: err.message || 'Something went wrong'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Weather service listening on port ${PORT}`);
  if (!process.env.OPENWEATHER_API_KEY) {
    console.warn('WARNING: OPENWEATHER_API_KEY is not set. API calls will fail.');
  }
});
