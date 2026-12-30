import { createPool } from "mysql2/promise";
import dotenv from "dotenv";
import * as fs from "fs";

dotenv.config();

const db = createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.TIDB_ENABLE_SSL === 'true' ? {
     minVersion: 'TLSv1.2',
     ca: process.env.TIDB_CA_PATH ? fs.readFileSync(process.env.TIDB_CA_PATH) : undefined
  } : null,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default db;