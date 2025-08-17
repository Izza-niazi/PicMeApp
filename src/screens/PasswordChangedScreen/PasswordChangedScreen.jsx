import React, { useEffect, useState } from "react";
import { serachPhotographer } from "../../api/api"; // typo preserved
import ChooseLocationCard from "../../components/ChooseLoactionCard/ChooseLocationCard";

const PhotographerSearchScreen = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchParams = {
    start_date: "2025-08-05",
    end_date: "2025-08-10",
    latitude: 31.5204,
    longitude: 74.3587,
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await serachPhotographer(searchParams); // typo here too
      setLoading(false);

      if (res.success) {
        setResults(res.data);
        console.log("Fetched photographers:", res.data);
      } else {
        console.error("Error fetching photographers:", res.data);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Photographers</h2>

      {loading && <p>Loading...</p>}
      {!loading && results.length === 0 && <p>No photographers found.</p>}

      {results.map((item, index) => (
        <div
          key={index}
          style={{ padding: 10, border: "1px solid #ccc", margin: 10 }}
        >
          <p>
            <strong>Location:</strong> {item.location}
          </p>
          <p>
            <strong>Available:</strong> {item.is_available ? "Yes" : "No"}
          </p>
          <p>
            <strong>Photographer:</strong> {item.photographer?.name || "N/A"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default PhotographerSearchScreen;
