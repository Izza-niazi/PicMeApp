import React from "react";
import { useNavigate } from "react-router-dom";
import "./PackageCard.css";

const PackageCard = ({ packageData, size = "small", isSelected = false }) => {
  const navigate = useNavigate();

  if (!packageData) return null;

  const handleContinueClick = () => {
    const packageWithPhotographerId = {
      ...packageData,
      photographer_id: packageData.photographer_id || "default_photographer_id",
    };

    navigate("/checkout", {
      state: {
        packageData: packageWithPhotographerId,
      },
    });
  };

  return (
    <div
      className={`package-card ${size}`}
      style={{
        backgroundColor: "var(--primary-color)",
      }}
    >
      <div className="package-card-header">
        <h3 className="heading-style">{packageData.name || "Package"}</h3>
        <p className="package-price">
          {packageData.symbol || "$"}
          {packageData.price || "0"}
        </p>
      </div>
      <ul className="package-description">
        {packageData.delivery_days && (
          <li>{packageData.delivery_days} days delivery</li>
        )}
        {packageData.description && <li>{packageData.description}</li>}
        {packageData.features?.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <button
        className={`continue-btn ${isSelected ? "selected" : ""}`}
        onClick={handleContinueClick}
        disabled={isSelected} // Disable button if it's selected
      >
        {isSelected ? "SELECTED" : "Continue"}
      </button>
    </div>
  );
};

export default PackageCard;
