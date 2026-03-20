import { Pool } from "pg";
import dotenv from "dotenv";
// 📦 dotenv
dotenv.config();

// 📚 Pool de conexiones
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
