import React from "react";
import "./NotFoundStyles.css";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import PMButton from "../PMButton";
import { Images } from "../../constants/Images";
import PMCalendar from "../PMCalendar";

const NotFound = () => {
  const navigate = useNavigate();
  const handleCodeComplete = (code) => {
    console.log("Verification Code:", code);
  };

  return (
    <div className="notFound-wrapper">
      <h1> 404 | Page not found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <br />

      <div className="button-wrapper">
        <PMButton
          type="filled"
          leftIcon={<FaArrowLeft />}
          onClick={() => navigate("/")}
        >
          {" "}
          BACK TO LOGIN
        </PMButton>

        <PMCalendar />
      </div>
    </div>
  );
};

export default NotFound;
