import React, { useEffect, useState, useRef } from "react";
import { FiX } from "react-icons/fi";
import "./PhotographerList.css";
import PMSearchInputs from "../PMSearchInputs";
import PhotographerCard from "../PhotographerCard";

const DEBOUNCE_MS = 500;

const PhotographerList = ({
  title = "Photographers Lists",
  subtitle = "Find the best photographers in your area for your next event!",
  results = [],
  loading = false,
  error = null,
  onSearch,
  onCardClick,
  onClose,
}) => {
  const [location, setLocation] = useState("");
  const [query, setQuery] = useState("");
  const debounceRef = useRef(null);

  // Persist search state to sessionStorage
  useEffect(() => {
    const stateToSave = { location, query };
    sessionStorage.setItem(
      "photographer_list_search_state",
      JSON.stringify(stateToSave)
    );
  }, [location, query]);

  // Restore search state from sessionStorage
  useEffect(() => {
    const savedState = sessionStorage.getItem("photographer_list_search_state");
    if (savedState) {
      const { location, query } = JSON.parse(savedState);
      setLocation(location || "");
      setQuery(query || "");
    }
  }, []);

  const triggerSearch = () => {
    const trimmedQuery = query.trim();
    const trimmedLocation = location.trim();
    if (typeof onSearch !== "function") return;

    if (trimmedLocation || trimmedQuery) {
      onSearch({
        start_date: "",
        end_date: "",
        location: trimmedLocation,
        query: trimmedQuery,
      });
    } else {
      navigator.geolocation.getCurrentPosition((pos) => {
        onSearch({
          start_date: "",
          end_date: "",
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          query: trimmedQuery,
        });
      });
    }
  };

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(triggerSearch, DEBOUNCE_MS);
    return () => clearTimeout(debounceRef.current);
  }, [location, query]);

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      triggerSearch();
    }
  };

  const filtered = results.filter((r) => {
    const name = (r?.photographer?.full_name || r?.name || "").toLowerCase();
    return name.includes(query.trim().toLowerCase());
  });

  return (
    <aside className="pl-panel">
      {onClose && (
        <button className="pl-close-btn" onClick={onClose} aria-label="Close">
          <FiX />
        </button>
      )}

      {/* Inputs (with border) */}
      <div className="pl-row" onKeyDown={onKeyDown}>
        <div className="pl-input">
          <PMSearchInputs
            type="default"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onClear={() => setLocation("")}
            placeholder="Search photographers by location"
            withBorder
          />
        </div>
      </div>

      {/* Header */}
      <header className="pl-header">
        <h2 className="pl-title">{title}</h2>
        <p className="pl-sub">{subtitle}</p>
      </header>

      {/* Name input */}
      <div className="pl-row" onKeyDown={onKeyDown}>
        <div className="pl-input">
          <PMSearchInputs
            type="name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search photographers"
            withBorder
          />
        </div>
      </div>

      {/* Messages */}
      {error && <div className="pl-msg error">{error}</div>}
      {loading && <div className="pl-msg">Loading photographers…</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="pl-msg">No photographers found.</div>
      )}

      {/* Grid list */}
      <div className="pl-list two-columns">
        {filtered.map((item, idx) => {
          const ph = item?.photographer || item;
          return (
            <div className="pl-card-wrap" key={`${ph?.id || "ph"}-${idx}`}>
              <PhotographerCard
                photographer={ph}
                onClick={() => onCardClick?.(ph)}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default PhotographerList;
