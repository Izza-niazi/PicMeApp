import React, { useState, useRef } from "react";
import "./NewPasswordScreenStyles.css";
import LeftSection from "../../components/LeftSection";
import RightSection from "../../components/RightSection";
import PMInput from "../../components/PMInput";
import PMButton from "../../components/PMButton";
import { Images } from "../../constants/Images";
import { validatePassword } from "../../utils/helper";

const NewPasswordScreen = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const handleSubmit = () => {
    const isPasswordValid = validatePassword(password);
    const isMatch = password === confirmPassword;

    setErrors({
      password: isPasswordValid
        ? ""
        : "At least 8 characters, including a letter, number, and symbol.",
      confirmPassword: isMatch ? "" : "Both passwords must match.",
    });

    if (isPasswordValid && isMatch) {
      console.log("Password Updated:", password);
      // TODO: API Integration here
    }
  };

  return (
    <div className="np-container">
      <div className="np-left">
        <LeftSection>
          <div className="np-form-wrapper">
            <h2 className="np-title">Create New Password</h2>
            <p className="np-subtitle">
              Your new password must be different from previously used password.
            </p>

            <PMInput
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirmPasswordRef.current?.focus();
              }}
              leftIcon={<Images.LockIcon />}
            />
            {errors.password && (
              <p className="np-input-error">{errors.password}</p>
            )}

            <PMInput
              ref={confirmPasswordRef}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
              leftIcon={<Images.LockIcon />}
            />
            {errors.confirmPassword && (
              <p className="np-input-error">{errors.confirmPassword}</p>
            )}

            <p className="np-hint">Both Password Must Match.</p>

            <PMButton type="filled" onClick={handleSubmit}>
              UPDATE PASSWORD
            </PMButton>
          </div>
        </LeftSection>
      </div>

      <div className="np-right">
        <RightSection />
      </div>
    </div>
  );
};

export default NewPasswordScreen;
