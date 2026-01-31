import React from "react";

export default function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const dropdown = {
    padding: "15px",
    borderRadius: "10px",
    width: "20%",
    fontSize: "1.2rem",
  };
  return (
    <>
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={dropdown}
      >
        <option value="">All Categories</option>
        {categories.map((i) => (
          <option key={i} value={i}>
            {i}
          </option>
        ))}
      </select>
    </>
  );
}
