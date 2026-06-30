import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {FaUser,FaEnvelope,FaLock,FaPhone,FaUserPlus,FaHospital} from "react-icons/fa";

import "./register.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    if(
      name === "" ||
      email === "" ||
      phone === "" ||
      password === ""
    ){

      alert("Please fill all fields");
      return;
    }
    alert("Registration Successful 🏥");
    navigate("/dashboard");
  };
  return (
    <div className="register-container">
      <div className="register-card">
        <div className="logo">
          <FaHospital />
        </div>
        <h1>HealthCare</h1>
        <p>Create your account</p>
        <form onSubmit={handleSubmit}>
          <label> Name</label>
          <div className="input-box">
            <FaUser className="icon"/>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>
          <label>Email</label>
          <div className="input-box">
            <FaEnvelope className="icon"/>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
          <label>Phone</label>
          <div className="input-box">
            <FaPhone className="icon"/>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
            />
          </div>
          <label>Password</label>
          <div className="input-box">
            <FaLock className="icon"/>
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>
          <button type="submit">
            <FaUserPlus /> Register </button>
            </form>
            <div className="login-link">Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};
export default Register;