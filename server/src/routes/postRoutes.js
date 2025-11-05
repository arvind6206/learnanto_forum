import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
  upvotePost,
} from "../controllers/postController.js";

const router = express.Router();

router.post("/", createPost);
router.get("/", getPosts);
router.get("/:id", getPostById);
router.put("/:id/upvote", upvotePost);

export default router;
