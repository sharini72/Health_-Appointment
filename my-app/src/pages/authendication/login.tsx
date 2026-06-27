import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    alert("Login Successful 🏥");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo">🏥</div>
        <h1>HealthCare</h1>
        <p>Appointment Management System</p>
        <form onSubmit={handleSubmit}>
          <label> Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label> Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="options">
            <div className="remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </div>
            <a href="#">Forgot Password?</a>
          </div>
          <button type="submit">Login</button>
        </form>
        
        {/* UPDATED LINE BELOW */}
        <div className="register">
          Don't have an account? <Link to="/register"> Register </Link>
        </div>
        
      </div>
    </div>
  );
};

export default Login;