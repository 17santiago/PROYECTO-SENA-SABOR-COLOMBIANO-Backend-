import  express from "express";
import  cors from "cors";

import authRoutes from "./routes/auth.routes";
import regionRoutes from "./routes/region.routes";
import favoriteRoutes from "./routes/favorite.routes";


import searchRoutes from "./routes/search.routes";
import path from "path/win32";
import blogRoutes from "./routes/blog.routes";

import  userRoutes  from "./routes/user.routes";
import adminRoutes from "./routes/admin.routes";


const app = express();

app.use(cors());
app.use(express.json());

app.use('/uploads/profile',express.static(path.join(__dirname, '../uploads')));
app.use('/uploads',express.static(path.join(__dirname, '../uploads')));
app.use('/uploads/recipes', express.static(path.join(__dirname, '../uploads')));
app.use("/auth", authRoutes);
app.use("/search", searchRoutes);
app.use("/region", regionRoutes);
app.use("/favorites", favoriteRoutes);
app.use("/blogs", blogRoutes);
app.use("/admin", adminRoutes);
app.use("/users", userRoutes)



export default app;
