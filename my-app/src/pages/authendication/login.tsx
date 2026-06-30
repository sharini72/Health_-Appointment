import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import {FaUser, FaLock, FaHospital, FaSignInAlt } from "react-icons/fa";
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
        <div className="logo">
          <FaHospital />
        </div>
        <h1>HealthCare</h1>
        <p>Appointment Management System</p>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <div className="input-box">
            <FaUser className="icon"/>
            <input
              type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          </div>
          <label>Password</label>
          <div className="input-box">
            <FaLock className="icon"/>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
          </div>
          <div className="options">
            <div className="remember">
              <input type="checkbox"/>
              <span>Remember me</span>
            </div>
            <a href="#">Forgot Password?</a>
          </div>
          <button type="submit">
            <FaSignInAlt />
            Login
          </button>
        </form>
        <div className="register">Don't have an account?
          <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
};


export default Login;