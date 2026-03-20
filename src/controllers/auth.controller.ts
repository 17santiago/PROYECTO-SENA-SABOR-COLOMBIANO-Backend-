import { pool } from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/* ======================
   REGISTER
====================== */
export const register = async (req: any, res: any) => {
  try {
    const { name, email, password } = req.body;

    // 🔐 Validaciones básicas
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Datos incompletos" });
    }

    // 🔎 Verificar si el usuario ya existe
    const userExists = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (userExists.rowCount > 0) {
      return res.status(409).json({ message: "Usuario ya existe" });
    }

    // 🔑 Hashear password
    const hashed = await bcrypt.hash(password, 10);

    // 🧠 Crear usuario 
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, email, role`,
      [name, email, hashed]
    );

    const user = result.rows[0];

    // 🔐 Generar token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    // 🚀 Respuesta final
    res.status(201).json({
      token,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering user" });
  }
};
/* ======================
   LOGIN
====================== */
export const login = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Usuario no existe" });
    }

    const user = result.rows[0];

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    // ✅ TOKEN 
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Error logging in" });
  }
};
