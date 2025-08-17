import React, { useRef, useState } from "react";
import "./DigitBoxStyles.css";

export default function DigitBox() {
  const [values, setValues] = useState(["", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const inputsRef = useRef([]);

  const handleChange = (index, e) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) return;

    const newValues = [...values];
    newValues[index] = val[0];
    setValues(newValues);

    if (index < values.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
    setFocusedIndex(index + 1);
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (values[index]) {
        const newValues = [...values];
        newValues[index] = "";
        setValues(newValues);
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
      setFocusedIndex(index > 0 ? index - 1 : 0);
    }
  };

  const handleFocus = (index) => {
    setFocusedIndex(index);
  };

  const handleBlur = () => {
    setFocusedIndex(null);
  };

  return (
    <div className="digit-box-container">
      {values.map((val, i) => (
        <input
          key={i}
          type="text"
          inputMode="numeric"
          maxLength={1}
          placeholder="–"
          value={val}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={() => handleFocus(i)}
          onBlur={handleBlur}
          ref={(el) => (inputsRef.current[i] = el)}
          className={`digit-box-input ${val ? "filled" : ""} ${
            focusedIndex === i ? "focused" : ""
          }`}
        />
      ))}
    </div>
  );
}
