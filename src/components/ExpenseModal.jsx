import React, { useState, useEffect } from "react";

export default function ExpenseModal({ onClose, onSave, editingExpense }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food & Drink");

  useEffect(() => {
    if (editingExpense) {
      setName(editingExpense.name);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
    }
  }, [editingExpense]);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{editingExpense ? "Edit Expense" : "Add Expense"}</h3>
        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Food & Drink</option>
          <option>Travel</option>
          <option>Groceries</option>
          <option>Health</option>
          
        </select>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button
            className="btn primary"
            onClick={() => {
              if (name && amount) onSave({ name, amount: Number(amount), category });
            }}
          >
            {editingExpense ? "Save Changes" : "Add Expense"}
          </button>
        </div>
      </div>
    </div>
  );
}
