import { Request, Response } from "express";
import { pool } from "../config/db";
import fs from "fs";
import path from "path";



export const getUserProfile = async (req: Request & { user?: any }, res: Response) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Usuario no autenticado" });
    }

    const result = await pool.query(
      "SELECT id, name, email, profile_image FROM users WHERE id = $1",
      [req.user.id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error obteniendo perfil de usuario" });
  }
};

export const uploadProfilePhoto = async (req: Request & { user?: any }, res: Response) => {
  try {
    
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Usuario no autenticado" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No se envió ninguna imagen" });
    }

    const userId = req.user.id;
    const photoPath = req.file.filename;

    // Buscar foto anterior
    const prev = await pool.query(
      "SELECT profile_image FROM users WHERE id = $1",
      [userId]
    );

    if (prev.rows[0]?.profile_image) {
      const oldPath = path.join("uploads/profiles", prev.rows[0].profile_image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await pool.query(
      "UPDATE users SET profile_image = $1 WHERE id = $2",
      [photoPath, userId]
    );

    res.json({ message: "Foto actualizada", photo: photoPath });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error subiendo foto" });
  }
};

export const deleteProfilePhoto = async (req: Request & { user?: any }, res: Response) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      "SELECT profile_image FROM users WHERE id = $1",
      [userId]
    );

    const image = result.rows[0]?.profile_image;
    if (image) {
      const imgPath = path.join("uploads/profiles", image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await pool.query(
      "UPDATE users SET profile_image = NULL WHERE id = $1",
      [userId]
    );

    res.json({ message: "Foto eliminada" });
  } catch (error) {
    res.status(500).json({ message: "Error eliminando foto" });
  }
};


