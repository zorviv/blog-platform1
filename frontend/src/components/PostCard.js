import React, { useState, useEffect } from "react";
import API from "../api";

export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes.length);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (userData) setUser(JSON.parse(userData));
  }, []);

  const handleLike = async () => {
    try {
      const { data } = await API.put(`/posts/${post._id}/like`);
      setLikes(data.likes);
    } catch (err) {
      alert("⚠️ Please login to like posts");
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    try {
      const { data } = await API.post(`/posts/${post._id}/comment`, {
        text: commentText,
      });
      setComments(data);
      setCommentText("");
    } catch {
      alert("⚠️ Please login to comment");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await API.delete(`/posts/${post._id}`);
      alert("✅ Post deleted successfully!");
      window.location.reload();
    } catch (err) {
      alert("⚠️ You can only delete your own posts.");
    }
  };

  const isOwner = user && post.user && user._id === post.user._id;

  return (
    <div className="post-card">
      {post.image && (
        <img
          src={`http://localhost:5000${post.image}`}
          alt="Post"
          className="post-image"
        />
      )}
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <p className="author">By {post.user?.username || "Unknown"}</p>

      <div style={{ marginTop: "10px" }}>
        <button onClick={handleLike}>❤️ {likes}</button>

        {/* ✅ Delete button only for post owner */}
        {isOwner && (
          <button
            onClick={handleDelete}
            style={{ marginLeft: "10px", background: "#ff4d4d" }}
          >
            🗑️ Delete
          </button>
        )}
      </div>

      {/* 💬 Comments */}
      <div className="comments-section">
        <h4>💬 Comments ({comments.length})</h4>
        {comments.length === 0 && (
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            No comments yet. Be the first!
          </p>
        )}
        {comments.map((c, i) => (
          <p key={i}>
            <strong>{c.user?.username || "User"}:</strong> {c.text}
          </p>
        ))}

        <div className="add-comment">
          <input
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button onClick={handleComment}>Send</button>
        </div>
      </div>
    </div>
  );
}
