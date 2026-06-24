import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../src/config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ensureSchema = async () => {
  const sqlPath = path.join(__dirname, '..', 'database', 'tables-only.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  await pool.query(sql);
};
