import React, { useState } from "react";
import API from "../api";
import { GoogleLogin } from "@react-oauth/google";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Normal Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("userData", JSON.stringify(data.user));
      setUser(data.user);
      window.location = "/";
    } catch {
      alert("Invalid credentials");
    }
  };

  // Google Login
  const handleGoogleSuccess = async (response) => {
    try {
      const { data } = await API.post("/auth/google", {
        token: response.credential,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("userData", JSON.stringify(data.user));
      setUser(data.user);
      window.location = "/";
    } catch {
      alert("Google Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Login</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => alert("Google Login Failed")}
        />
      </div>
    </div>
  );
}
