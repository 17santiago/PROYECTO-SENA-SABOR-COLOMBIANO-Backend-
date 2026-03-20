import { Request, Response } from "express";
import { pool } from "../config/db";

export const smartSearchRecipes = async (req: Request, res: Response) => {
  const { q } = req.query;

  if (!q) return res.json([]);

  try {
    // 1. Buscar si existe región
    const regionResult = await pool.query(
      `SELECT id FROM regions WHERE name ILIKE $1 LIMIT 1`,
      [`%${q}%`]
    );

    // 2. Si existe región → traer SOLO recetas de esa región
    if (regionResult.rows.length > 0) {
      const regionId = regionResult.rows[0].id;

      const recipesByRegion = await pool.query(
        `
        SELECT 
          recipes.id,
          recipes.name,
          recipes.ingredients,
          recipes.steps ,
          recipes.galery AS galery,
          regions.name AS region_name,
          regions.image_url AS region_image
        FROM recipes
        JOIN regions ON recipes.region_id = regions.id
        WHERE recipes.region_id = $1
        `,
        [regionId]
      );

      return res.json(recipesByRegion.rows);
    }

    // 3. Si NO es región → buscar por receta o ingrediente
    const recipes = await pool.query(
      `
      SELECT 
        recipes.id,
        recipes.name,
        recipes.ingredients,
        recipes.steps ,
        recipes.galery AS galery,
        regions.name AS region_name,
        regions.image_url AS region_image
      FROM recipes
      JOIN regions ON recipes.region_id = regions.id
      WHERE 
        recipes.name ILIKE $1
        OR recipes.ingredients ILIKE $1
      `,
      [`%${q}%`]
    );

    res.json(recipes.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en búsqueda' });
  }
};
