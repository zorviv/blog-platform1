import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";
import "./App.css";
import API from "./api";

export default function App() {
  const [user, setUser] = useState(null);

  // Load logged-in user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      API.get("/posts") // small test request to verify token
        .then(() => setUser(JSON.parse(localStorage.getItem("userData"))))
        .catch(() => setUser(null));
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/profile" element={<Profile user={user} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
