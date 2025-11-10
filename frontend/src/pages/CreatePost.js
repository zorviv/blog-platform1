import React, { useState } from "react";
import API from "../api";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    await API.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    alert("Post created!");
    window.location = "/";
  };

  return (
    <div className="create-container">
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Content" onChange={(e) => setContent(e.target.value)} />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button>Create</button>
      </form>
    </div>
  );
}
