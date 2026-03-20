import { pool } from "../config/db";

// ➕ Agregar favorito
export const addFavorite = async (req: any, res: any) => {
  const userId = req.user.id;
  const { recipe_id } = req.body;

  await pool.query(
    "INSERT INTO favorites (user_id, recipe_id) VALUES ($1, $2)",
    [userId, recipe_id]
  );

  res.json({ message: "Receta agregada a favoritos" });
};

// 📋 Ver favoritos del usuario
export const getFavorites = async (req: any, res: any) => {
  try {
    const userId = req.user.id;
    

    const result = await pool.query(`
      SELECT 
        recipes.id,
        recipes.name,
        recipes.ingredients,
        recipes.steps,
        recipes.galery,
        regions.image_url AS region
      FROM favorites
      JOIN recipes ON favorites.recipe_id = recipes.id
      JOIN regions ON recipes.region_id = regions.id
      WHERE favorites.user_id = $1
    `, [userId]);

    res.json(result.rows);
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
};


export const removeFavorite = async (req: any, res: any) => {
  const userId = req.user.id;
  const { recipe_id } = req.params;

  await pool.query(
    "DELETE FROM favorites WHERE user_id = $1 AND recipe_id = $2",
    [userId, recipe_id]
  );

  res.json({ message: "Receta eliminada de favoritos" });
};