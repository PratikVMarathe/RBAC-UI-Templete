import React, { useState } from "react";
import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";
import "../styles/StudentsDashboard.css";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";

import { LuNotebookPen } from "react-icons/lu";
import { FaCalendarCheck } from "react-icons/fa";
import { SiSessionize } from "react-icons/si";
import { MdOutlinePayments } from "react-icons/md";
import { MdCardMembership } from "react-icons/md";
import { FaCheckToSlot } from "react-icons/fa6";

const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

const StudentsDashboard = ({ user }) => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];
  return (
    <div className="students-dashboard">
      {/* Membership Overview */}
      <div className="cards-grid">
        <DashboardCard
          title="My Attendance"
          value="92%"
          description="This month"
          icon={LuNotebookPen}
        />
        <DashboardCard
          title="Progress Score"
          value="85%"
          description="Coach feedback"
          icon={FaCalendarCheck}
        />
        <DashboardCard
          title="Upcoming Sessions"
          value="5"
          description="This week"
          icon={SiSessionize}
        />
        <DashboardCard
          title="Payments"
          value="Paid"
          description="Valid till 30th Sept"
          icon={MdOutlinePayments}
        />
        <DashboardCard
          title="Membership Plan"
          value="Quarterly"
          description="Renews in 45 days"
          icon={MdCardMembership}
        />
        <DashboardCard
          title="Facility Slots"
          value="Booked: 3"
          description="This month"
          icon={FaCheckToSlot}
        />
      </div>
{/* actions={[
            "Book a Slot",
            "Check Attendance",
            "View Feedback",
            "Renew Membership",
          ]} */}
      {/* Quick Self Service */}
      <div className="quick-actions-container">
        <QuickActions
          actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
        />
      </div>
    </div>
  );
};

export default StudentsDashboard;
