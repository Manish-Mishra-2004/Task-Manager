import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AuthStyles.css";
import AuthServices from "../../Services/AuthServices";
import toast from "react-hot-toast";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate  = useNavigate()

  // Login Function
  const loginHandler = async (e) => {
    try {
      e.preventDefault();
      const data = {
        email,
        password
      }
      const res = await AuthServices.loginUser(data);
      toast.success(res.data.message)
      navigate("/home")
      console.log(res)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className="form-container">
      <div className="form">
        <div className="mb-3 center">
          <i className="fa-solid fa-circle-user"></i>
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
            Not a User? Please
            <Link to="/register"> Register</Link>
          </p>
          <button type="submit" className="login-btn" onClick={loginHandler}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
