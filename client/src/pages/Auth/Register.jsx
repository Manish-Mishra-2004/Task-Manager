import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AuthStyles.css";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");


  // Login Function
  const loginHandler = (e) => {
    try {
      e.preventDefault();
      alert("Login Data: " + email + " " + password);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="form-container">
      <div className="form">
        <div className="mb-3 center">
          <i className="fa-solid fa-circle-user"></i>
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-bottom">
          <p className="text-center">
            Already a User? Please
            <Link to="/login"> Login</Link>
          </p>
          <button type="submit" className="login-btn" onClick={loginHandler}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
