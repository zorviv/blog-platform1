import express from "express";
import { upload } from "../utils/upload.js";
import { protect } from "../middleware/authMiddleware.js";
import Post from "../models/Post.js";

const router = express.Router();

/* 📝 CREATE POST */
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required." });
    }

    const newPost = await Post.create({
      user: req.user._id,
      title,
      content,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    res.status(201).json(newPost);
  } catch (error) {
    console.error("❌ Error creating post:", error.message);
    res.status(500).json({ message: "Failed to create post", error: error.message });
  }
});

/* 🧾 GET ALL POSTS */
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username avatar")
      .populate("comments.user", "username avatar")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    console.error("❌ Error fetching posts:", error.message);
    res.status(500).json({ message: "Failed to fetch posts", error: error.message });
  }
});

/* ❤️ LIKE / UNLIKE POST */
router.put("/:id/like", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    const userId = req.user._id;
    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ message: "Like status updated", likes: post.likes.length });
  } catch (error) {
    console.error("❌ Error liking post:", error.message);
    res.status(500).json({ message: "Failed to like/unlike post", error: error.message });
  }
});

/* 💬 ADD COMMENT */
router.post("/:id/comment", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = {
      user: req.user._id,
      text: req.body.text,
    };

    post.comments.push(comment);
    await post.save();
    await post.populate("comments.user", "username avatar");

    res.json(post.comments);
  } catch (error) {
    console.error("❌ Error adding comment:", error.message);
    res.status(500).json({ message: "Failed to add comment", error: error.message });
  }
});

/* 🗑️ DELETE POST (only owner can delete) */
router.delete("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // ✅ Ensure only owner can delete their post
    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to delete this post" });
    }

    await post.deleteOne();
    res.json({ message: "✅ Post deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting post:", error.message);
    res.status(500).json({ message: "Failed to delete post", error: error.message });
  }
});

/* 📤 FILE UPLOAD (from PC) */
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ message: "✅ File uploaded successfully", fileUrl });
  } catch (error) {
    console.error("❌ Upload error:", error.message);
    res.status(500).json({ message: "File upload failed", error: error.message });
  }
});

export default router;
