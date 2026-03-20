import { Router } from "express";
import {   getRegions } from "../controllers/region.controller";


const router = Router();

router.get("/", (req, res) => {getRegions(req, res);
});


export default router;
