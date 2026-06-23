// Login.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Icons
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Login Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", formData);

    alert("Login Successful");
  };

  // Google Login
  const handleGoogleLogin = () => {
    alert("Continue with Google");
  };

  // Facebook Login
  const handleFacebookLogin = () => {
    alert("Continue with Facebook");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background:
          "linear-gradient(to right, rgb(58, 123, 213), rgb(58, 96, 115))",
      }}
    >
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{
          width: "430px",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">Welcome Back</h2>

          <p className="text-muted">
            Login to continue your journey
          </p>
        </div>

        {/* Google Login */}
        <div className="d-grid gap-3 mb-4">
          <button
            className="btn btn-light border rounded-3 py-2 d-flex align-items-center justify-content-center gap-2"
            onClick={handleGoogleLogin}
          >
            <FcGoogle size={24} />
            Continue with Google
          </button>

          {/* Facebook Login */}
          <button
            className="btn btn-primary rounded-3 py-2 d-flex align-items-center justify-content-center gap-2"
            onClick={handleFacebookLogin}
          >
            <FaFacebookF />
            Continue with Facebook
          </button>
        </div>

        {/* Divider */}
        <div className="position-relative text-center mb-4">
          <hr />

          <span
            className="bg-white px-2 text-muted"
            style={{
              position: "absolute",
              top: "-12px",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            OR
          </span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className="form-control rounded-3 py-2"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control rounded-start-3 py-2"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <span
                className="input-group-text bg-white"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-end mb-4">
            <Link
              to="/forgot-password"
              className="text-decoration-none"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn btn-success w-100 rounded-3 py-2 fw-semibold"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-4">
          <small className="text-muted">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-decoration-none fw-semibold"
            >
              Signup
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
}