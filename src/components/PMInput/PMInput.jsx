// src/components/PMInput.jsx
import React, { forwardRef } from "react";
import "./PMInputStyles.css";

const PMInput = forwardRef(
  (
    {
      type = "text",
      placeholder = "",
      value,
      onChange,
      leftIcon,
      rightIcon,
      onRightIconClick,
      ...rest
    },
    ref
  ) => {
    return (
      <div className="pm-input-wrapper">
        {leftIcon && <span className="icon left">{leftIcon}</span>}
        <input
          ref={ref}
          type={type}
          className="pm-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          {...rest}
        />
        {rightIcon && (
          <span className="icon right" onClick={onRightIconClick}>
            {rightIcon}
          </span>
        )}
      </div>
    );
  }
);

export default PMInput;
