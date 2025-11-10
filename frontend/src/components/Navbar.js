import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => navigate("/")}>MyBlog</h2>

      <div className="nav-right">
        <Link to="/">Home</Link>

        {token ? (
          <>
            <Link to="/create">Create</Link>
            <Link to="/profile">Profile</Link>

            {/* ✅ User info display */}
            {user && (
              <div className="user-info">
                <img src={user.avatar || "/default.png"} alt="profile" />
                <span>{user.username}</span>
              </div>
            )}

            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
