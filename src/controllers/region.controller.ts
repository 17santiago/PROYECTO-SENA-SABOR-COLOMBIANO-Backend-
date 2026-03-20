// 📦 Importar
import { Request, Response } from "express";
import { pool } from "../config/db";


// 📊 Exportar
export const getRegions = async (req: Request, res: Response) => {
  const result = await pool.query(`
    SELECT 
      regions.name AS region,
      regions.image_url AS image_url
      
    FROM regions
    `);
  res.json(result.rows);
};

