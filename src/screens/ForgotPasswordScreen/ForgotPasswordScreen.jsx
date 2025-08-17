import React, { useState, useRef } from "react";
import LeftSection from "../../components/LeftSection";
import RightSection from "../../components/RightSection";
import PMButton from "../../components/PMButton";
import PMInput from "../../components/PMInput";
import { Images } from "../../constants/Images";
import { validateEmail } from "../../utils/helper";
import "./ForgotPasswordScreenStyles.css";

import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const emailRef = useRef(null);

  const handleChange = (value) => {
    setEmail(value);
    setError(validateEmail(value) ? "" : "Please enter a valid email.");
  };

  const handleContinue = () => {
    const isEmailValid = validateEmail(email);
    if (!isEmailValid) {
      setError("Please enter a valid email.");
      return;
    }

    console.log("Requesting password reset for:", email);
    // Future API call here
  };

  return (
    <div className="forgot-container">
      <div className="forgot-left">
        <LeftSection>
          <div className="forgot-form-wrapper">
            <h2 className="forgot-title">Forgot Password?</h2>
            <p className="forgot-subtext">
              Please enter your email address to request a password reset
            </p>

            <PMInput
              ref={emailRef}
              type="email"
              placeholder="abc@email.com"
              value={email}
              onChange={(e) => handleChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleContinue();
              }}
              leftIcon={<Images.MessageIcon />}
            />
            {error && <p className="input-error">{error}</p>}

            <PMButton type="filled" onClick={handleContinue}>
              CONTINUE
            </PMButton>

            <PMButton
              type="outlined"
              leftIcon={<Images.BackIcon />}
              onClick={() => navigate("/login")}
            >
              BACK TO LOGIN
            </PMButton>
          </div>
        </LeftSection>
      </div>

      <div className="forgot-right">
        <RightSection />
      </div>
    </div>
  );
}
