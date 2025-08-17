import React from "react";
import "./PMDividerStyles.css";

const PMDivider = () => {
  return (
    <div className="pm-divider">
      <div className="pm-line left" />
      <span className="pm-text">OR</span>
      <div className="pm-line right" />
    </div>
  );
};

export default PMDivider;
