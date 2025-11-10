import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom"; // ✅ Import Link

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    axios
      .post("http://127.0.0.1:8000/api/token/", form)
      .then((res) => {
        localStorage.setItem("access", res.data.access);
        navigate("/students");
      })
      .catch(() => alert("Invalid credentials"));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🔐 Login</h2>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
      /><br /><br />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      /><br /><br />
      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: "10px" }}>
        Don’t have an account?{" "}
        {/* ✅ Use Link for smooth React Router navigation */}
        <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
