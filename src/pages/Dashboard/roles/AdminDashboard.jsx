import React, { useState } from "react";
import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";

import { FaUsers } from "react-icons/fa";
import { FaUsersBetweenLines } from "react-icons/fa6";
import { MdOutlinePendingActions } from "react-icons/md";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { GrCompliance } from "react-icons/gr";
import { RiAlertFill } from "react-icons/ri";


import "../styles/AdminDashboard.css";

const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

const AdminDashboard = ({ user }) => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];

  return (
    <div className="admin-dashboard">
      {/* High-Level Metrics */}
      <div className="cards-grid">
        <DashboardCard
          title="Total Users"
          value="1,245"
          description="All registered users"
          icon={FaUsers}
        />
        <DashboardCard
          title="Active Coaches"
          value="12"
          description="Verified coaching staff"
          icon={FaUsersBetweenLines}
        />
        <DashboardCard
          title="Pending Approvals"
          value="5"
          description="New vendor requests"
          icon={MdOutlinePendingActions}
        />
        <DashboardCard
          title="Revenue (This Month)"
          value="₹8,75,000"
          description="All streams"
          icon={FaMoneyBillTrendUp}
        />
        <DashboardCard
          title="System Alerts"
          value="2"
          description="Audit issues flagged"
          icon={RiAlertFill}
        />
        <DashboardCard
          title="Compliance Status"
          value="✔ Up-to-date"
          description="Last audit passed"
          icon={GrCompliance}
        />
      </div>

      {/* Role & User Management - Use QuickActions */}
      <div className="quick-actions-container">
        <QuickActions
          actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
        />

        {/* Show data below the Quick Actions based on selection */}
        <div className="quick-action-content mt-6">
          <ActionComponent />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;