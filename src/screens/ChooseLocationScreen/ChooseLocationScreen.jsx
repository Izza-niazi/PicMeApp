import React from "react";
import ChooseLocationCard from "../../components/ChooseLoactionCard";
import LeftSection from "../../components/LeftSection";
import "./ChooseLocationScreen.css";

const ChooseLocationScreen = () => {
  return (
    <div className="container">
      <LeftSection>
        <ChooseLocationCard />
      </LeftSection>
    </div>
  );
};

export default ChooseLocationScreen;
