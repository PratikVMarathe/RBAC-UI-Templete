// src/pages/Dashboard/Dashboard.jsx
import React from "react";
import { useAuth } from "../../context/AuthContext";
import OpsExecutiveDashboard from "./roles/OpsExecutiveDashboard";
import BDExecutiveDashboard from "./roles/BDExecutiveDashboard";
import AccountsDashboard from "./roles/AccountsDashboard";
import CoachesDashboard from "./roles/CoachesDashboard";
import StudentsDashboard from "./roles/StudentsDashboard";
import AdminDashboard from "./roles/AdminDashboard";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const roleMap = {
    USERS: "Student/User",
    OPS_EXECUTIVE: "Operations Executive",
    BD_EXECUTIVE: "Business Development Executive",
    ACCOUNTS: "Accounts Manager",
    COACHES: "Coach",
    ADMIN: "Administrator",
  };

  const getRoleDisplayName = (role) => roleMap[role] || role;

  const renderRoleSpecificDashboard = () => {
    const userRole = user?.roles?.[0];
    switch (userRole) {
      case "OPS_EXECUTIVE":
        return <OpsExecutiveDashboard user={user} />;
      case "BD_EXECUTIVE":
        return <BDExecutiveDashboard user={user} />;
      case "ACCOUNTS":
        return <AccountsDashboard user={user} />;
      case "COACHES":
        return <CoachesDashboard user={user} />;
      case "USERS":
        return <StudentsDashboard user={user} />;
      case "ADMIN":
        return <AdminDashboard user={user} />;
      default:
        return <StudentsDashboard user={user} />;
    }
  };

  return (
    <div className="dashboard min-h-screen bg-gray-50">
      {/* Header */}
      <header className="dashboard-navbar">
        <div className="navbar-content">
          {/* Left Side: Logo and App Name */}
          <div className="navbar-brand">
            <div className="navbar-logo">SA</div>
            <span className="navbar-title">Sportified SOP Management</span>
          </div>
          {/* Right Side: User Info and Logout */}
          <div className="navbar-user">
            <div className="user-info">
              <span className="navbar-welcome">Welcome back,</span>
              <span className="navbar-username">{user?.username}</span>
            </div>
            <span className="navbar-role">
              {getRoleDisplayName(user?.roles?.[0])}
            </span>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Hi, {user?.username}! 👋
          </h2>
          <p className="text-gray-600 text-lg">
            Welcome to your {getRoleDisplayName(user?.roles?.[0])} dashboard
          </p>
        </div>

        {renderRoleSpecificDashboard()}
      </main>
    </div>
  );
};

export default Dashboard;
