// Signup.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// React Icons
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Signup Data:", formData);

    alert("Signup Successful");
  };

  // Google Signup
  const handleGoogleSignup = () => {
    alert("Google Signup Clicked");
  };

  // Facebook Signup
  const handleFacebookSignup = () => {
    alert("Facebook Signup Clicked");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background:
          "linear-gradient(to right,rgb(50, 205, 167),rgb(43, 43, 43))",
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
          <h2 className="fw-bold text-primary">Create Account</h2>

          <p className="text-muted">
            Signup to continue your journey
          </p>
        </div>

        {/* Google Signup */}
        <div className="d-grid gap-3 mb-4">
          <button
            className="btn btn-light border rounded-3 py-2 d-flex align-items-center justify-content-center gap-2"
            onClick={handleGoogleSignup}
          >
            <FcGoogle size={24} />
            Continue with Google
          </button>

          {/* Facebook Signup */}
          <button
            className="btn btn-primary rounded-3 py-2 d-flex align-items-center justify-content-center gap-2"
            onClick={handleFacebookSignup}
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

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="fullname"
              className="form-control rounded-3 py-2"
              placeholder="Enter your full name"
              value={formData.fullname}
              onChange={handleChange}
              required
            />
          </div>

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
                placeholder="Create password"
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

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Confirm Password
            </label>

            <div className="input-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                className="form-control rounded-start-3 py-2"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <span
                className="input-group-text bg-white"
                style={{ cursor: "pointer" }}
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="btn btn-success w-100 rounded-3 py-2 fw-semibold"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-4">
          <small className="text-muted">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-decoration-none fw-semibold"
            >
              Login
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
}