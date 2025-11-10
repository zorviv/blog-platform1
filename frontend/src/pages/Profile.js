import React from "react";

export default function Profile() {
  const token = localStorage.getItem("token");
  if (!token) return <h3>Please login first</h3>;

  return (
    <div className="profile-container">
      <h2>Your Profile</h2>
      <p>Welcome back! You can extend this page with bio and posts later.</p>
    </div>
  );
}
