import express, { Router } from "express"
import { createPost, deletePost, getAllPost, getPost, updatePost } from "../controllers/postController.js"

const router = express(Router())

router.post("/", createPost)
router.get("/", getAllPost)
router.get("/:id", getPost)
router.put("/:id", updatePost)
router.delete("/:id", deletePost)

export default router