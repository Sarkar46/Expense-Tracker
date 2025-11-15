import React, { useState } from "react";

export default function BudgetModal({ onClose, onAdd }) {
  const [amount, setAmount] = useState("");

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Budget</h3>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={() => onAdd(amount)}>Add</button>
        </div>
      </div>
    </div>
  );
}
 