import React from "react";
import "./SocialButton.css";
import { Images } from "../../constants/Images";

const SocialButton = ({ type = "google", onClick }) => {
  const isGoogle = type === "google";

  const IconComponent = isGoogle ? Images.GoogleIcon : Images.FacebookIcon;
  const label = isGoogle ? "Login with Google" : "Login with Facebook";

  return (
    <button
      className={`social-button ${isGoogle ? "google" : "facebook"}`}
      onClick={onClick}
    >
      <span className="icon left">
        <IconComponent width={22} height={22} />
      </span>
      <span className="label">{label}</span>
    </button>
  );
};

export default SocialButton;
