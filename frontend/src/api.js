import axios from "axios";

// ✅ Backend base URL (make sure backend runs on port 5000)
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: false, // keep false for local setup
  timeout: 10000, // prevents hanging
});

// ✅ Automatically attach token to every request
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => Promise.reject(error)
);

// ✅ Handle network errors globally
API.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response) {
      alert("⚠️ Network error: Cannot connect to backend. Check if backend is running on port 5000.");
    }
    return Promise.reject(error);
  }
);

export default API;
