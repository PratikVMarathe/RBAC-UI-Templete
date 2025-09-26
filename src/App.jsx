import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import Dashboard from "./pages/Dashboard/Dashboard";
import NotFoundPage from "./pages/NotFound/NotFoundPage";
import Loader from "./components/Loader/Loader";

import './App.css'

const App = () => {
  const [currentPage, setCurrentPage] = useState("login");
  const { user, loading } = useAuth();

  if (loading) return <Loader />;

  if (user) return <Dashboard />;

  switch (currentPage) {
    case "register":
      return <RegisterPage onNavigate={setCurrentPage} />;
    case "404":
      return <NotFoundPage onNavigate={setCurrentPage} />;
    case "login":
    default:
      return <LoginPage onNavigate={setCurrentPage} />;
  }
};

export default App;
