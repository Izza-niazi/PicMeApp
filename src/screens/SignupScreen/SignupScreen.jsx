import React, { useState, useRef } from "react";
import "./SignupScreenStyles.css";
import LeftSection from "../../components/LeftSection";
import RightSection from "../../components/RightSection";
import PMButton from "../../components/PMButton";
import PMDivider from "../../components/PMDivider";
import SocialButton from "../../components/SocialButton";
import PMInput from "../../components/PMInput";
import PMToggle from "../../components/PMToggle";
import { Images } from "../../constants/Images";
import {
  validateEmail,
  validatePassword,
  validateFullName1To3Words,
} from "../../utils/helper";
import { useNavigate } from "react-router-dom";

const SignupScreen = () => {
  const [data, setData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));

    if (field === "email") {
      setErrors((prev) => ({
        ...prev,
        email: validateEmail(value) ? "" : "Please enter a valid email.",
      }));
    }

    if (field === "password") {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value)
          ? ""
          : "At least 8 characters, including a letter, number, and symbol.",
      }));
    }

    if (field === "confirmPassword") {
      setErrors((prev) => ({
        ...prev,
        confirmPassword:
          value === data.password ? "" : "Passwords do not match.",
      }));
    }

    if (field === "fullName") {
      setErrors((prev) => ({
        ...prev,
        fullName: validateFullName1To3Words(value)
          ? ""
          : "Enter 1 to 3 words, 2–25 characters each.",
      }));
    }
  };

  const handleSignup = () => {
    const isFullNameValid = validateFullName1To3Words(data.fullName);
    const isEmailValid = validateEmail(data.email);
    const isPasswordValid = validatePassword(data.password);
    const isPasswordMatch = data.password === data.confirmPassword;

    const isValid =
      isFullNameValid &&
      isEmailValid &&
      isPasswordValid &&
      isPasswordMatch &&
      agree;

    if (!isValid) {
      setErrors({
        fullName: isFullNameValid
          ? ""
          : "Enter 1 to 3 words, 2–25 characters each.",
        email: isEmailValid ? "" : "Please enter a valid email.",
        password: isPasswordValid
          ? ""
          : "At least 8 characters, including a letter, number, and symbol.",
        confirmPassword: isPasswordMatch ? "" : "Passwords do not match.",
        agree: agree ? "" : "You must agree to continue.",
      });
      return;
    }

    console.log("Signup Success:", data);
    // Future API call: POST to https://api-dev.thepicmeapp.com/api/v1/auth/signup
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <LeftSection>
          <div className="login-form-wrapper">
            <h2 className="login-title">Sign Up</h2>

            <PMInput
              placeholder="Full Name"
              value={data.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") emailRef.current?.focus();
              }}
              leftIcon={<Images.ProfileIcon />}
            />
            {errors.fullName && (
              <p className="input-error">{errors.fullName}</p>
            )}

            <PMInput
              ref={emailRef}
              type="email"
              placeholder="abc@email.com"
              value={data.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") passwordRef.current?.focus();
              }}
              leftIcon={<Images.MessageIcon />}
            />
            {errors.email && <p className="input-error">{errors.email}</p>}

            <PMInput
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              placeholder="Your password"
              value={data.password}
              onChange={(e) => handleChange("password", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirmPasswordRef.current?.focus();
              }}
              leftIcon={<Images.LockIcon />}
              rightIcon={
                <span onClick={() => setShowPassword((prev) => !prev)}>
                  {showPassword ? <Images.EyeIcon /> : <Images.CloseEyeIcon />}
                </span>
              }
            />
            {errors.password && (
              <p className="input-error">{errors.password}</p>
            )}

            <PMInput
              ref={confirmPasswordRef}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={data.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSignup();
              }}
              leftIcon={<Images.LockIcon />}
              rightIcon={
                <span onClick={() => setShowConfirmPassword((prev) => !prev)}>
                  {showConfirmPassword ? (
                    <Images.EyeIcon />
                  ) : (
                    <Images.CloseEyeIcon />
                  )}
                </span>
              }
            />
            {errors.confirmPassword && (
              <p className="input-error">{errors.confirmPassword}</p>
            )}
            <n></n>

            <PMButton type="filled" onClick={handleSignup}>
              SIGN UP
            </PMButton>

            <PMDivider />

            <SocialButton type="google" />
            <SocialButton type="facebook" />

            <p className="signup-prompt">
              Already have an account?{" "}
              <span onClick={() => navigate("/")}>Login</span>
            </p>
          </div>
        </LeftSection>
      </div>

      <div className="login-right">
        <RightSection />
      </div>
    </div>
  );
};

export default SignupScreen;
