// 📦 Importar
import { pool } from "../config/db";

// 📊 Exportar
export const getBlogs = async (_req: any, res: any) => {
  const result = await pool.query(`
    SELECT 
      blogs.id,
      blogs.title,
      blogs.description,
      blogs.content,
      regions.name AS region,
      regions.image_url AS image_url
    FROM blogs
    JOIN regions ON blogs.region_id = regions.id
  `);

  res.json(result.rows);
};








