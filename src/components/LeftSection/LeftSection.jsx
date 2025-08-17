import React from "react";
import "./LeftSectionStyles.css";
import { Images } from "../../constants/Images";

const LeftSection = ({ showLogo = true, children }) => {
  return (
    <div className="left-section">
      {showLogo && (
        <div className="logo-container">
          <img src={Images.logo} alt="Logo" className="logo-image" />
        </div>
      )}
      <div className="left-section-body">{children}</div>
    </div>
  );
};

export default LeftSection;
