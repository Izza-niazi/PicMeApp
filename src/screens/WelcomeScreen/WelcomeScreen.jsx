import React from "react";
import RightSection from "../../components/RightSection";
import PMButton from "../../components/PMButton";
import LeftSection from "../../components/LeftSection";
import "./WelcomeScreenStyles.css";
import { useNavigate } from "react-router-dom";

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="right-wrapper">
        <RightSection variant="blue-globe" />
      </div>
      <div className="left-wrapper">
        <LeftSection>
          <h2>
            Experience <br />
            Photography In a new <br />
            Dimension
          </h2>
          <PMButton onClick={() => navigate("/login")} type="filled">
            CONTINUE AS CUSTOMER
          </PMButton>
          <PMButton onClick={() => navigate("/login")}>
            CONTINUE AS PHOTOGRAPHER
          </PMButton>
        </LeftSection>
      </div>
    </div>
  );
};

export default WelcomeScreen;
