import { Router } from "express";
import { upload } from "../middleware/upload.middleware";
import { auth } from "../middleware/auth.middleware";
import {  uploadProfilePhoto,  deleteProfilePhoto, getUserProfile,} from "../controllers/user.controller";


const router = Router();

router.get(
  "/profile",
  auth,
  getUserProfile
);

router.post(
  "/profile/photo",
  auth,
  upload.single("photo"),
  uploadProfilePhoto
);

router.delete(
  "/profile/photo",
  auth,
  deleteProfilePhoto
);

export default router;
