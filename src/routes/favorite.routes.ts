import { Router } from "express";
import { addFavorite, getFavorites } from "../controllers/favorite.controller";
import { auth } from "../middleware/auth.middleware";
import { removeFavorite } from "../controllers/favorite.controller";



const router = Router();

router.delete("/:recipe_id", auth, removeFavorite);
router.post("/", auth, addFavorite);
router.get("/fav", auth, getFavorites);

export default router;
