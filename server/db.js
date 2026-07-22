const mysql = require('mysql2');
require('dotenv').config();

// Create a MySQL connection pool for better concurrency and reliability
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Nandu*123',
  database: process.env.DB_NAME || 'manalorry',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Log pool errors without crashing the process
pool.on('error', (err) => {
  console.error('❌ MySQL Pool Error:', err);
});

// Export the promise‑based pool for async/await usage throughout the app
module.exports = pool;