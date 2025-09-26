import React from "react";
// import { CheckCircle, FileText, Users } from "lucide-react"; // Example icons
import "./styles/DashboardCard.css";

const DashboardCard = ({ title, value, description, icon: Icon }) => {
  return (
    <div className="dashboard-card bg-white shadow rounded-lg p-4 flex items-start space-x-4">
      {Icon && <Icon className="h-10 w-10 text-blue-500" />}
      <div>
        <h3 className="dashboard-card-title font-semibold text-gray-700">{title}</h3>
        <p className="dashboard-card-value text-xl font-bold">{value}</p>
        <p className="dashboard-card-desc text-gray-500">{description}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
