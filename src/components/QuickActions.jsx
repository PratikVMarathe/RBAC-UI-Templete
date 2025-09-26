import React from "react";
import "./styles/QuickActions.css";

const QuickActions = ({ actions, selectedAction, setSelectedAction }) => (
  <div className="quick-actions bg-white shadow rounded-lg p-4">
    <h3 className="quick-actions-title mb-4 font-bold text-lg">QUICK ACTIONS</h3>
    <div className="quick-actions-row flex gap-6">
      {actions.map((action) => (
        <button
          key={action}
          className={`quick-actions-btn px-7 py-3 rounded-xl font-medium shadow-md
            ${selectedAction === action ? "active" : ""}
          `}
          onClick={() => setSelectedAction(action)}
        >
          {action}
        </button>
      ))}
    </div>
  </div>
);

export default QuickActions;
