import React from "react";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  const inputField = {
    padding: "15px",
    borderRadius: "10px",
    width: "40%",
    fontSize: "1.2rem",
    marginRight: "20px",
  };
  return (
    <>
      <input
        type="text"
        placeholder="Enter a movie name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={inputField}
      />
    </>
  );
}
