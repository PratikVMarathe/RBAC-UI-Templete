import React from "react";
import "./NotFoundPage.css";

const NotFoundPage = ({ onNavigate }) => {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry, the page you're looking for doesn’t exist.</p>
      <div className="actions">
        <button onClick={() => onNavigate("login")}>Go to Login</button>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    </div>
  );
};

export default NotFoundPage;
