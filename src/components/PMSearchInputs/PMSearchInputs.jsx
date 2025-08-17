import React, { useEffect } from "react";
import { FiArrowLeft, FiX } from "react-icons/fi";
import { Images } from "../../constants/Images";
import "./PMSearchInputs.css";

const PMSearchInputs = ({
  type = "default",
  value,
  onChange,
  onClear,
  placeholder,
  withBorder = false, // <-- NEW PROP
  ...rest
}) => {
  // Decide base class (location or name bar) + optional border modifier
  const containerClass =
    (type === "name" ? "name-bar" : "location-bar") +
    (withBorder ? " with-border" : "");

  // Effect for persistence of search value
  useEffect(() => {
    if (type === "default") {
      // Save the search value in sessionStorage whenever it changes
      sessionStorage.setItem("search_input_value", value);
    }
  }, [value, type]);

  // Restore value from sessionStorage when component mounts
  useEffect(() => {
    const savedValue = sessionStorage.getItem("search_input_value");
    if (savedValue) {
      onChange({ target: { value: savedValue } }); // Restore saved search value
    }
  }, [onChange]);

  return (
    <div className={containerClass}>
      {type === "default" && <FiArrowLeft className="icon" />}

      {type === "name" && (
        <Images.SearchIcon
          style={{ width: 20, height: 20, color: "#8D8D8D" }}
        />
      )}

      <input
        type="text"
        className={type === "name" ? "name-input" : "location-input"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...rest}
      />

      {type === "default" && value && (
        <FiX className="icon clear-icon" onClick={onClear} />
      )}

      {type === "name" && <div className="divider" />}

      {type === "name" && (
        <Images.FilterIcon
          style={{ width: 20, height: 20, color: "#8D8D8D" }}
        />
      )}
    </div>
  );
};

export default PMSearchInputs;
