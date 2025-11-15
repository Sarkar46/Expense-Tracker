import React from "react";

const categories = ["All", "Travel", "Groceries", "Food & Drink", "Health"];

export default function CategoryBar({ selected, onSelect }) {
  return (
    <div className="category-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-btn ${selected === cat ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
