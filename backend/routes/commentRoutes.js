import express from "express";
import Comment from "../models/Comment.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const comment = await Comment.create({
    post: req.body.postId,
    user: req.user._id,
    text: req.body.text,
  });
  res.json(comment);
});

router.get("/:postId", async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("user", "username avatar")
    .sort({ createdAt: -1 });
  res.json(comments);
});

export default router;
