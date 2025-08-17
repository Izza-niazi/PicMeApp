import React from "react";
import "./PMToggleStyles.css";

const PMToggle = ({ isChecked, onChange, label }) => {
  return (
    <label className="pm-toggle-wrapper">
      <input
        type="checkbox"
        className="pm-toggle-input"
        checked={isChecked}
        onChange={onChange}
      />
      <span className="pm-toggle-slider" />
      <span className="pm-toggle-label">{label}</span>
    </label>
  );
};

export default PMToggle;
