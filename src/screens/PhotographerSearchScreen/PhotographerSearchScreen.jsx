import React, { useEffect, useRef, useState } from "react";
import { serachPhotographer } from "../../api/api";
import SearchInput from "../../components/SearchInput";
import PhotographerMap from "../../components/PhotographerMap";
import PhotographerList from "../../components/PhotographerList";
import PhotographerProfile from "../../components/PhotographerProfile";
import Header from "../../components/Header";
import "./PhotographerSearchScreen.css";

const PhotographerSearchScreen = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState(null);
  const [currentCenter, setCurrentCenter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(null);

  // Overlay state
  const [selectedPhotographer, setSelectedPhotographer] = useState(null);
  const [showList, setShowList] = useState(false);
  const listRef = useRef(null);

  // Get location on mount
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentCenter([latitude, longitude]);
        setSearchParams({
          latitude,
          longitude,
          start_date: "",
          end_date: "",
          query: "",
        });
      },
      () => {
        const defaultLat = 31.5204;
        const defaultLng = 74.3587;
        setCurrentCenter([defaultLat, defaultLng]);
        setSearchParams({
          latitude: defaultLat,
          longitude: defaultLng,
          start_date: "",
          end_date: "",
          query: "",
        });
      }
    );
  }, []);

  // Fetch photographers when params change
  useEffect(() => {
    const fetchPhotographers = async () => {
      if (!searchParams) return;
      setLoading(true);
      setError(null);

      try {
        const filteredParams = Object.fromEntries(
          Object.entries(searchParams).filter(([_, v]) => v !== "")
        );

        const { query, ...locationParams } = filteredParams;
        const res = await serachPhotographer(locationParams);

        if (res.success) {
          let photographers = [];
          const raw = res.data;

          if (Array.isArray(raw)) {
            photographers = raw;
          } else if (Array.isArray(raw?.data)) {
            photographers = raw.data;
          } else if (raw?.photographer) {
            photographers = [raw];
          }

          const trimmedQuery = (query || "").trim().toLowerCase();
          if (trimmedQuery) {
            photographers = photographers
              .map((item) => {
                const p = item?.photographer || item;
                const name = (p?.name || p?.full_name || "").toLowerCase();
                const matchIndex = name.indexOf(trimmedQuery);
                return { item, matchIndex };
              })
              .filter(({ matchIndex }) => matchIndex !== -1)
              .sort((a, b) => a.matchIndex - b.matchIndex)
              .map(({ item }) => item);
          }

          setResults(photographers);
        } else {
          setError("Failed to fetch photographers.");
        }
      } catch (err) {
        console.error("API Error:", err);
        setError("Network error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchPhotographers();
  }, [searchParams]);

  // Auto scroll overlay into view when list appears
  useEffect(() => {
    if (showList && !loading && listRef.current) {
      listRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showList, loading]);

  // Optional: close list with ESC
  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setSelectedPhotographer(null);
        setShowList(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const geocodeLocation = async (location) => {
    const mock = {
      lahore: { latitude: 31.5204, longitude: 74.3587 },
      karachi: { latitude: 24.8607, longitude: 67.0011 },
      multan: { latitude: 30.1575, longitude: 71.5249 },
      islamabad: { latitude: 33.6844, longitude: 73.0479 },
    };
    return (
      mock[location.toLowerCase()] || {
        latitude: 31.5204,
        longitude: 74.3587,
      }
    );
  };

  const handleSearch = async ({ query, location, start_date, end_date }) => {
    const trimmedQuery = (query || "").trim();
    setSearchQuery(trimmedQuery);
    setError(null);

    try {
      let coords;
      if (location?.match(/^-?\d+\.\d+,-?\d+\.\d+$/)) {
        const [lat, lng] = location.split(",");
        coords = { latitude: parseFloat(lat), longitude: parseFloat(lng) };
      } else if (location) {
        coords = await geocodeLocation(location);
      } else {
        const pos = await new Promise((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject)
        );
        coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
      }

      setCurrentCenter([coords.latitude, coords.longitude]);
      setSearchParams({
        latitude: coords.latitude,
        longitude: coords.longitude,
        query: trimmedQuery,
        start_date: start_date || "",
        end_date: end_date || "",
      });

      setSelectedPhotographer(null);
      setShowList(true);
    } catch (err) {
      setError("Could not find location. Try another one.");
    }
  };

  return (
    <>
      <Header />
      <div className="photographer-search-container">
        {/* Map with overlay that swaps content */}
        <section className="map-section">
          <div className="search-input-overlay" ref={listRef}>
            {/* Default: Search box */}
            {!showList && !selectedPhotographer && (
              <SearchInput onSearch={handleSearch} />
            )}

            {/* List mode */}
            {showList && !selectedPhotographer && (
              <PhotographerList
                title="Photographers List"
                subtitle="Find the best photographers in your area for your next event!"
                results={results}
                loading={loading}
                error={error}
                onSearch={handleSearch}
                onCardClick={(ph) => setSelectedPhotographer(ph)}
                onClose={() => {
                  setSelectedPhotographer(null);
                  setShowList(false);
                }}
              />
            )}

            {/* Profile mode */}
            {selectedPhotographer && (
              <PhotographerProfile
                photographer={selectedPhotographer}
                onBack={() => setSelectedPhotographer(null)}
              />
            )}
          </div>

          {/* Map underlay */}
          <PhotographerMap
            photographers={results}
            center={currentCenter || [31.5204, 74.3587]}
            searchQuery={searchQuery}
          />
        </section>
      </div>
    </>
  );
};

export default PhotographerSearchScreen;
