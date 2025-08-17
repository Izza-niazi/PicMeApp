import React from "react";
import "./PMButtonStyles.css";

const PMButton = ({
  type = "outlined",
  leftIcon,
  rightIcon,
  children,
  onClick,
  style = {},
}) => {
  return (
    <button className={`pm-button ${type}`} onClick={onClick} style={style}>
      {leftIcon && <span className="icon left">{leftIcon}</span>}
      <span className="label">{children}</span>
      {rightIcon && <span className="icon right">{rightIcon}</span>}
    </button>
  );
};

export default PMButton;
