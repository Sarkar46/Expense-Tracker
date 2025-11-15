import React from "react";

export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Expense</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Action</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e, i) => (
          <tr key={e.id}>
            <td>{i + 1}</td>
            <td>{e.name}</td>
            <td>{e.category}</td>
            <td>₹{e.amount}</td>
            <td>
              <button className="edit" onClick={() => onEdit(e)}>Edit</button>
              <button className="delete" onClick={() => onDelete(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
