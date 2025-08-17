import React, { useEffect, useState } from "react";
import DigitBox from "../../components/DigitBox";
import LeftSection from "../../components/LeftSection";
import RightSection from "../../components/RightSection";
import PMButton from "../../components/PMButton";

import "./VerificationScreenStyles.css";

export default function Verification() {
  const [timer, setTimer] = useState(20);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  return (
    <div className="verification-container">
      <div className="verification-left">
        <LeftSection>
          <div className="verification-form-wrapper">
            <div className="verification-title">
              <h2>Verification</h2>
            </div>
            <p className="verification-subtext">
              We’ve sent you the verification code on abc@gmail.com
            </p>

            <DigitBox />

            <PMButton type="filled">CONTINUE</PMButton>

            <p className="resend-code">
              Re-send code in{" "}
              <span>{`0:${timer.toString().padStart(2, "0")}`}</span>
            </p>
          </div>
        </LeftSection>
      </div>

      <div className="verification-right">
        <RightSection />
      </div>
    </div>
  );
}
