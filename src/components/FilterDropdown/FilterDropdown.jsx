import React from "react";

const options = [
  "Wedding Photographer",
  "Street Photographer",
  "Birthday Photographer",
  "Concert Photographer",
  "Travel Photographer",
];

const FilterDropdown = ({ selectedType, onChange }) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <select
        value={selectedType}
        onChange={(e) => onChange(e.target.value)}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          backgroundColor: "#fff",
          fontSize: "1rem",
          cursor: "pointer",
          minWidth: "200px",
        }}
      >
        <option value="">All Photographer Types</option>
        {options.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;
