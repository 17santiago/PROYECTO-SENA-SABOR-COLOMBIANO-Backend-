import multer from "multer";
import path from "path";

// 📂 Donde se guardan las imágenes
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, "uploads/profiles");
  },
  filename: (_req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

// 🖼️ Aceptar CUALQUIER imagen
const fileFilter: multer.Options["fileFilter"] = (
  _req,
  file,
  cb
) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Solo se permiten imágenes"));
  }
};

// ⬆️ Upload final
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
});
