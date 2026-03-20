import { Router } from "express";
import { getAllUsers, deleteUser } from "../controllers/admin.controller";
import { auth } from "../middleware/auth.middleware";
import { isAdmin } from "../middleware/admin.middleware";

const router = Router();

router.get("/users", auth, isAdmin, getAllUsers);
router.delete("/users/:id", auth, isAdmin, deleteUser);

export default router;
