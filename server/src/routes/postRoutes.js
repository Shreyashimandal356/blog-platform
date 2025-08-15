import { Router } from "express";
import { requireAuth, requireOwnerOrAdmin } from "../middleware/auth.js";
import {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  listMyPosts
} from "../controllers/postController.js";
import Post from "../models/Post.js";

const router = Router();

// Public
router.get("/", listPosts);
router.get("/:idOrSlug", getPost);

// Private
router.get("/me/mine", requireAuth, listMyPosts);
router.post("/", requireAuth, createPost);
router.patch(
  "/:id",
  requireAuth,
  requireOwnerOrAdmin(async (req) => (await Post.findById(req.params.id))?.author),
  updatePost
);
router.delete(
  "/:id",
  requireAuth,
  requireOwnerOrAdmin(async (req) => (await Post.findById(req.params.id))?.author),
  deletePost
);

export default router;
