import React from "react";
import "./RightSectionStyles.css";
import { Images } from "../../constants/Images";

const RightSection = ({ variant = "plain" }) => {
  const selectedImage =
    variant === "blue-globe"
      ? Images.CameraWithBlueGlobe
      : variant === "white-globe"
      ? Images.CameraWithWhiteGlobe
      : Images.Camera;

  return (
    <div className="right-container">
      <div className="image-wrapper">
        <img src={selectedImage} alt="camera" className="camera-image" />
      </div>
    </div>
  );
};

export default RightSection;
