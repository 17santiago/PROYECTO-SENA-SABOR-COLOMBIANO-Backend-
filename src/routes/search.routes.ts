import { Router } from "express";
import { smartSearchRecipes } from "../controllers/search.controller";
const router = Router();

export default router;

router.get('/search', smartSearchRecipes);