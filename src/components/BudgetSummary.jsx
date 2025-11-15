import React from "react";

export default function BudgetSummary({ budget, totalExpense, remaining }) {
  return (
    <div className="summary">
      <div className="card blue">
        <h3>Total Budget</h3>
        <p>₹{budget.toLocaleString()}</p>
      </div>
      <div className="card red">
        <h3>Total Expense</h3>
        <p>₹{totalExpense.toLocaleString()}</p>
      </div>
      <div className="card green">
        <h3>Remaining</h3>
        <p>₹{remaining.toLocaleString()}</p>
      </div>
    </div>
  );
}
