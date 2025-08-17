import React from "react";
import PMButton from "../PMButton";
import { Images } from "../../constants/Images";
import "./ChooseLocationCard.css";
import { useNavigate } from "react-router-dom";
import LeftSection from "../LeftSection";

const ChooseLocationCard = ({}) => {
  const navigate = useNavigate();

  return (
    <div className="choose-location-wrapper">
      <div className="choose-location-card">
        <img src={Images.chooseMap} alt="Choose Map" />
        <h2>Search Location</h2>
        <p>Find the best photographers in your area for your next event!</p>
        <PMButton type="filled" onClick={() => navigate("/searchphotographer")}>
          Choose Location
        </PMButton>
      </div>
    </div>
  );
};

export default ChooseLocationCard;
