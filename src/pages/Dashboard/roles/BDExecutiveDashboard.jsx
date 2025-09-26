import React, { useState } from "react";
import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";


const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

const BDExecutiveDashboard = () => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];
  return (
    <div className="bd-dashboard">
      {/* Key Sales Metrics */}
      <div className="cards-grid">
        <DashboardCard
          title="Leads in Pipeline"
          value="120"
          description="New + Follow-ups"
        />
        <DashboardCard
          title="Conversion Rate"
          value="32%"
          description="Inquiry to Enrollment"
        />
        <DashboardCard
          title="Pending Dues"
          value="₹12,500"
          description="Awaiting Payments"
        />
        <DashboardCard
          title="Equipment Sales"
          value="45"
          description="This Month"
        />
      </div>

      <div className="quick-actions-container">
        <QuickActions
          actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          // actions={[
          //   "Promote Equipment",
          //   "Update Conversion Funnel",
          //   "Follow-up on Corporate Leads",
          // ]}
        />
      </div>
    </div>
  );
};

export default BDExecutiveDashboard;
