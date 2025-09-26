import React , { useState } from "react";
import DashboardCard from "../../../components/DashboardCard";
import QuickActions from "../../../components/QuickActions";
import { AllUsers, ManageCoaches, ManageVendors, ViewReports } from "../../../components/adminSections";

import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { MdOutlinePendingActions } from "react-icons/md";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { GiReceiveMoney } from "react-icons/gi";

import "../styles/AccountsDashboard.css";

const ADMIN_ACTION_CONTENT = {
  "All Users": AllUsers,
  "Manage Coaches": ManageCoaches,
  "Manage Vendors": ManageVendors,
  "View All Reports": ViewReports,
};

const AccountsDashboard = () => {
  const [selectedAction, setSelectedAction] = React.useState("All Users");
  const ActionComponent = ADMIN_ACTION_CONTENT[selectedAction];
  return (
    <div className="accounts-dashboard">
      
      <div className="cards-grid">
        <DashboardCard
          title="Total Revenue"
          value="₹5,45,000"
          description="This Month"
          icon={FaMoneyBillTrendUp}
        />
        <DashboardCard
          title="Pending Dues"
          value="₹22,300"
          description="Outstanding Payments"
          icon={MdOutlinePendingActions}
        />
        <DashboardCard
          title="Vendor Invoices"
          value="12"
          description="Awaiting Validation"
          icon={LiaFileInvoiceSolid}
        />
        <DashboardCard
          title="Salary Disbursed"
          value="₹1,25,000"
          description="This Week"
          icon={GiReceiveMoney}
        />
      </div>

      <div className="quick-actions-container">
        <QuickActions
        actions={Object.keys(ADMIN_ACTION_CONTENT)}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          // actions={[
          //   "Verify Payments",
          //   "Validate Vendor Invoices",
          //   "Reconcile Reports",
          // ]}
        />
      </div>
    </div>
  );
};

export default AccountsDashboard;
