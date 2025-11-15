import React, { useState, useEffect } from "react";
import BudgetSummary from "./components/BudgetSummary";
import ExpenseTable from "./components/ExpenseTable";
import ExpenseCharts from "./components/ExpenseCharts";
import CategoryBar from "./components/CategoryBar";
import ConfirmModal from "./components/ConfirmModal";
import ExpenseModal from "./components/ExpenseModal";
import BudgetModal from "./components/BudgetModal";
import "./style.css";

export default function App() {
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget");
    return saved ? JSON.parse(saved) : 20000;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Pizza", amount: 499, category: "Food & Drink" },
      { id: 2, name: "Train Ticket", amount: 1200, category: "Travel" },
      { id: 3, name: "Medicine", amount: 300, category: "Health" },
    ];
  });

  const [filter, setFilter] = useState("All");

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ open: false, id: null });

  const totalExpense = expenses.reduce((a, e) => a + e.amount, 0);
  const remaining = budget - totalExpense;
  const filtered = filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => setExpenses([...expenses, { id: Date.now(), ...expense }]);
  const updateExpense = (id, updated) =>
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, ...updated } : e)));
  const addBudget = (amount) => setBudget(budget + Number(amount));
  const requestDelete = (id) => setConfirmDelete({ open: true, id });
  const confirmDeleteExpense = () => {
    setExpenses(expenses.filter((e) => e.id !== confirmDelete.id));
    setConfirmDelete({ open: false, id: null });
  };

  return (
    <div className="container">
      <header className="topbar">
        <h2>Expense Tracker</h2>
          </header>
          <h1>Hello Siddique</h1>

      <BudgetSummary budget={budget} totalExpense={totalExpense} remaining={remaining} />

      
      <div className="category-section">
        <CategoryBar selected={filter} onSelect={setFilter} />
        <div className="category-buttons">
          <button className="btn primary" onClick={() => setShowExpenseModal(true)}>
            + Add Expense
          </button>
          <button className="btn outline" onClick={() => setShowBudgetModal(true)}>
            + Add Budget
          </button>
        </div>
      </div>

      <ExpenseCharts expenses={filtered} />

      <ExpenseTable
        expenses={filtered}
        onEdit={(e) => {
          setEditingExpense(e);
          setShowExpenseModal(true);
        }}
        onDelete={(id) => requestDelete(id)}
      />

      {showExpenseModal && (
        <ExpenseModal
          onClose={() => {
            setShowExpenseModal(false);
            setEditingExpense(null);
          }}
          onSave={(data) => {
            editingExpense ? updateExpense(editingExpense.id, data) : addExpense(data);
            setShowExpenseModal(false);
            setEditingExpense(null);
          }}
          editingExpense={editingExpense}
        />
      )}

      {showBudgetModal && (
        <BudgetModal
          onClose={() => setShowBudgetModal(false)}
          onAdd={(amount) => {
            addBudget(amount);
            setShowBudgetModal(false);
          }}
        />
      )}

      {confirmDelete.open && (
        <ConfirmModal
          title="Confirm Delete"
          message="Are you sure you want to delete this expense?"
          onCancel={() => setConfirmDelete({ open: false, id: null })}
          onConfirm={confirmDeleteExpense}
        />
      )}
    </div>
  );
}
