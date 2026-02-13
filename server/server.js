const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Career Development System API',
    version: '1.0.0'
  });
});

app.get('/api/test', (req, res) => {
  res.json({ 
    success: true,
    message: 'API is running...',
    timestamp: new Date().toISOString()
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error'
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║   Career Development System API                        ║
║   Server running on port ${PORT}                           ║
║   Environment: ${process.env.NODE_ENV}                       ║
║   http://localhost:${PORT}                                 ║
╚════════════════════════════════════════════════════════╝
  `);
});

process.on('unhandledRejection', (err) => {
  console.log(`❌ Error: ${err.message}`);
  server.close(() => process.exit(1));
});