import React, { useState } from "react";
import { apiCall } from "../../api/api";
import "./RegisterPage.css";

const RegisterPage = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    roles: ["USERS"],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const roleOptions = [
    { value: "USERS", label: "Users (Students)" },
    { value: "OPS_EXECUTIVE", label: "Ops Executive" },
    { value: "BD_EXECUTIVE", label: "BD Executive" },
    { value: "ACCOUNTS", label: "Accounts" },
    { value: "COACHES", label: "Coach" },
  ];

  const handleChange = (e) => {
    if (e.target.name === "roles") {
      setFormData({ ...formData, roles: [e.target.value] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await apiCall("/api/auth/register", "POST", formData);
      setSuccess("Account created successfully! You can now sign in.");
      setFormData({
        username: "",
        email: "",
        password: "",
        roles: ["USERS"],
      });
      setTimeout(() => onNavigate("login"), 2000);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      {/* Left side: form */}
      <div className="register-left">
        <form className="register-form" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <div className="input-group">
            <span className="icon">👤</span>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">✉️</span>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">👥</span>
            <select name="roles" value={formData.roles[0]} onChange={handleChange}>
              {roleOptions.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="login-link">
            Already have an account?{" "}
            <span onClick={() => onNavigate("login")}>Sign In</span>
          </p>
        </form>
      </div>

      {/* Right side: gradient */}
      <div className="register-right">
        <div className="register-right-content">
          <h1>Join Sportified!</h1>
          <p>Create your account to access our sports management platform.</p>
        </div>
        {/* Decorative lines/circles */}
        <div className="decorative-lines">
          <div className="circle"></div>
          <svg viewBox="0 0 400 600" className="lines-svg">
            <path
              d="M50 100 Q200 150 350 200 T50 400 Q200 450 350 500"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
