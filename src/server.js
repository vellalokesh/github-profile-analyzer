import dotenv from 'dotenv';
import app from './app.js';
import pool from './config/db.js';
import { ensureSchema } from '../scripts/ensure-schema.js';

dotenv.config();

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || '0.0.0.0';

const start = async () => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    await ensureSchema();
    console.log('MySQL connected and schema ready');
  } catch (error) {
    console.error('MySQL connection failed:', error.message);
    console.error('Set DB_HOST, DB_USER, DB_PASSWORD, DB_NAME in environment variables');
    process.exit(1);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health: /api/health`);
  });
};

start();
