import React, { useRef } from "react";
import { LuCalendarDays } from "react-icons/lu";
import "./PMDatePicker.css";

const PMDatePicker = ({ value, onChange, placeholder = "Select date" }) => {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current?.showPicker?.();
  };

  return (
    <div className="pm-date-wrapper" onClick={handleClick}>
      {!value && <span className="pm-date-placeholder">{placeholder}</span>}
      {value && <span className="pm-date-value">{value}</span>}

      <input
        type="date"
        ref={inputRef}
        value={value}
        onChange={onChange}
        onKeyDown={(e) => e.preventDefault()}
        className="pm-native-input"
      />

      <LuCalendarDays className="pm-date-icon" />
    </div>
  );
};

export default PMDatePicker;
