import { pool } from "../config/db";

export const getAllUsers = async (_req: any, res: any) => {
  const result = await pool.query(
    "SELECT id, name, email, profile_image FROM users"
  );

  res.json(result.rows);
};

export const deleteUser = async (req: any, res: any) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM users WHERE id = $1",
    [id]
  );

  res.json({ message: "Usuario eliminado correctamente" });
};