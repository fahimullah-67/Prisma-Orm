import express from "express"
import { CreateProfile, GetProfile, updateProfile } from "../controllers/profileController.js"

const router = express.Router()

router.post("/", CreateProfile);
router.get("/:id", GetProfile);
router.put("/:id", updateProfile);

export default router