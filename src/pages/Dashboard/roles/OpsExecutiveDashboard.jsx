import React, { useState } from "react";
import { FaUsers } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { GrCompliance } from "react-icons/gr";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";

import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";

const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

import "../styles/OpsExecutiveDashboard.css";

const OpsExecutiveDashboard = () => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];
  return (
    <div className="ops-dashboard space-y-6">
      {/* Overview Cards */}
      <div className="cards-row">
        <DashboardCard
          title="Daily Attendance"
          value="95%"
          description="Across all batches"
          icon={FaUsers}
        />
        <DashboardCard
          title="Collections Verified"
          value="₹1,20,000"
          description="This week"
          icon={MdVerified}
        />
        <DashboardCard
          title="Compliance Reports"
          value="3"
          description="Pending audits"
          icon={GrCompliance}
        />
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-container">
        <QuickActions
          actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          // actions={[
          //   "Update Attendance",
          //   "Verify Enrolments",
          //   "Sync Inventory",
          //   "Submit Audit Report",
          // ]}
        />
      </div>
    </div>
  );
};

export default OpsExecutiveDashboard;
