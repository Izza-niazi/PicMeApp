import React, { useState, useRef } from "react";
import "./SearchInput.css";
import { FiArrowLeft, FiX } from "react-icons/fi";
import { LuCalendarDays } from "react-icons/lu";
import PMButton from "../PMButton";
import PMSearchInputs from "../PMSearchInputs";

import { Images } from "../../constants/Images";

import PMDatePicker from "../PMDatePicker";

const SearchInput = ({ onSearch }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    if (location || query) {
      onSearch({
        start_date: from,
        end_date: to,
        location: location.trim(),
        query: query.trim(),
      });
    } else {
      navigator.geolocation.getCurrentPosition((pos) => {
        onSearch({
          start_date: from,
          end_date: to,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          query: query.trim(),
        });
      });
    }
  };

  return (
    <div className="search-wrapper">
      <div className="search-input">
        <PMSearchInputs
          type="default"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onClear={() => setLocation("")}
          placeholder="Find for Photographers"
        />

        <button
          className="inline-location-button"
          onClick={() => {
            navigator.geolocation.getCurrentPosition((pos) => {
              const lat = pos.coords.latitude.toFixed(6);
              const lng = pos.coords.longitude.toFixed(6);
              setLocation(`${lat}, ${lng}`);
            });
          }}
        >
          <Images.LocationIcon />
        </button>
      </div>

      {/* <PMSearchInputs
        type="name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
        placeholder="Search Photographer"
      /> */}

      <div className="date-fields">
        <PMDatePicker
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="From "
        />

        <PMDatePicker
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="To "
        />
      </div>

      <div className="button-wrapper">
        <PMButton type="filled" onClick={handleSearch}>
          Search Photographer
        </PMButton>
      </div>
    </div>
  );
};

export default SearchInput;
