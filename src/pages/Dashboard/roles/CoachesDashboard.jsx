import React, { useState } from "react";
import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";

import { FaUsers } from "react-icons/fa";
import "../styles/CoachesDashboard.css";

const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

const CoachesDashboard = ({ user }) => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];
  return (
    <div className="coaches-dashboard">
      {/* My Batches as Dashboard Cards */}
      <div className="cards-grid">
        <DashboardCard
          title="Junior A"
          value="14 students"
          description="6:00 AM"
          icon={FaUsers}
        />
        <DashboardCard
          title="Senior B"
          value="12 students"
          description="8:00 AM"
          icon={FaUsers}
        />
        <DashboardCard
          title="Beginner C"
          value="10 students"
          description="5:00 PM"
          icon={FaUsers}
        />
      </div>

      {/* Student Feedback Reports Card */}
      <DashboardCard
        title="Student Feedback Reports"
        value="3 students pending"
        description="Weekly notes pending submission"
      />

      {/* QuickActions for coach-specific tasks */}
      <div className="quick-actions-container">
        <QuickActions
          actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          // actions={[
          //   "Mark Attendance",
          //   "Submit Performance Report",
          //   "Log Incident Report",
          //   "Schedule Extra Workshop",
          // ]}
        />
      </div>
    </div>
  );
};

export default CoachesDashboard;
