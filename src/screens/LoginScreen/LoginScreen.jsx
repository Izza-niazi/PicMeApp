import React, { useState, useRef } from "react";
import "./LoginScreenStyle.css";
import LeftSection from "../../components/LeftSection";
import RightSection from "../../components/RightSection";
import PMButton from "../../components/PMButton";
import PMDivider from "../../components/PMDivider";
import SocialButton from "../../components/SocialButton";
import PMInput from "../../components/PMInput";
import PMToggle from "../../components/PMToggle";
import { postAPIWithoutAuth } from "../../api/api";
import { LOGIN_URL } from "../../api/apiUrls";
import {
  setAccessToken,
  setRememberME,
  removeRememberME,
} from "../../utils/localStorage";
import { Images } from "../../constants/Images";
import { validateEmail, validatePassword } from "../../utils/helper";
import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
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
          : "Password must be at least 8 characters, contain a number, letter, and symbol.",
      }));
    }
  };

  const handleLogin = async () => {
    const emailValid = validateEmail(data.email);
    const passwordValid = validatePassword(data.password);

    if (!emailValid || !passwordValid) {
      setErrors({
        email: emailValid ? "" : "Please enter a valid email.",
        password: passwordValid
          ? ""
          : "Password must be at least 8 characters, contain a number, letter, and symbol.",
      });
      return;
    }

    try {
      const response = await postAPIWithoutAuth(LOGIN_URL, {
        ...data,
        type: 0,
      });

      if (response.success) {
        // Header could be "authorization" or "Authorization"; some APIs also return token in body.
        const raw =
          response.headers?.authorization ||
          response.headers?.Authorization ||
          response.data?.token;

        if (!raw) {
          console.error("No token found in login response.");
          return;
        }

        const token = raw.startsWith("Bearer ") ? raw : `Bearer ${raw}`;
        await setAccessToken(token);

        if (rememberMe) {
          await setRememberME("true");
        } else {
          await removeRememberME();
        }

        navigate("/chooselocation");
      } else {
        console.log("Login Failed", response.data);
      }
    } catch (e) {
      console.error("Login error", e);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <LeftSection>
          <div className="login-form-wrapper">
            <h2 className="login-title">Sign in</h2>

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
                if (e.key === "Enter") handleLogin();
              }}
              leftIcon={<Images.LockIcon />}
            />
            {errors.password && (
              <p className="input-error">{errors.password}</p>
            )}

            <div className="remember-forgot-row">
              <PMToggle
                isChecked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                label="Remember Me"
              />
              <p
                className="forgot-text"
                onClick={() => navigate("/forgotpassword")}
              >
                Forgot Password?
              </p>
            </div>

            <PMButton type="filled" onClick={handleLogin}>
              SIGN IN
            </PMButton>

            <PMDivider />

            <SocialButton type="google" />
            <SocialButton type="facebook" />

            <p className="signup-prompt">
              Don't have an account?{" "}
              <span onClick={() => navigate("/signup")}>Sign up</span>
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

export default LoginScreen;
