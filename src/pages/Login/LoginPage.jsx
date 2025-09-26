import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { apiCall } from "../../api/api";
import "./LoginPage.css";

const LoginPage = ({ onNavigate }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await apiCall("/api/auth/login", "POST", formData);
      if (response.token) {
        login({ username: response.username, roles: response.roles }, response.token);
      } else {
        setError(response.message || "Login failed");
      }
    } catch (err) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left side: decorative */}
      <div className="login-left">
        <div className="login-left-content">
          <h1>Welcome Back!</h1>
          <p>Sign in to access your Sportified account</p>
        </div>
        <div className="login-left-decor">
          {/* Decorative circles */}
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      {/* Right side: form */}
      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Sign In</h2>

          {error && <p className="error">{error}</p>}

          <div className="input-group">
            <span className="icon">👤</span>
            <input
              type="text"
              name="username"
              placeholder="Username or Email"
              value={formData.username}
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

          <div className="options">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <button type="button" className="forgot-btn">
              Forgot password?
            </button>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <p className="signup-link">
            New here?{" "}
            <span onClick={() => onNavigate("register")}>Create an Account</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;