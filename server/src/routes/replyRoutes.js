import express from "express";
import { addReply, getReplies } from "../controllers/replyController.js";

const router = express.Router();

router.post("/", addReply);
router.get("/:postId", getReplies);

export default router;
