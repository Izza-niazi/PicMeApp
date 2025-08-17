import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../../components/Header";
import PackageCard from "../../components/PackageCard";
import PMCalendar from "../../components/PMCalendar"; // Import the PMCalendar component
import { getPhotographerCalendar } from "../../api/api"; // Import the API function
import "./ScheduleScreen.css";

const ScheduleScreen = () => {
  const { state } = useLocation(); // Get package data from the previous screen
  const [calendarData, setCalendarData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [packageData, setPackageData] = useState(state?.packageData || null);

  const photographerId = packageData?.photographer_id;

  // Log photographer_id to check if it's being passed correctly
  useEffect(() => {
    console.log("Photographer ID from state:", photographerId); // Log the photographer_id
  }, [photographerId]);

  // Fetch photographer calendar if photographerId exists
  useEffect(() => {
    const fetchCalendar = async () => {
      if (!photographerId) {
        setError("Photographer ID is missing.");
        console.log("Photographer ID is missing.");
        return;
      }

      try {
        setLoading(true);
        // Fetch the photographer's calendar data using photographerId
        const response = await getPhotographerCalendar(photographerId);

        console.log("Fetched Calendar Data:", response); // Log the fetched data for debugging

        if (response.success) {
          setCalendarData(response.data); // If successful, store the data
          console.log("Calendar Data:", response.data); // Log the successful calendar data
        } else {
          setError(response.message || "Failed to load calendar"); // Handle failure
          console.log("Failed to load calendar:", response.message); // Log error message
        }
      } catch (err) {
        setError("Network error occurred"); // Handle network error
        console.error("Network error:", err); // Log the network error
      } finally {
        setLoading(false); // Set loading to false once done
        console.log("Loading state is now false");
      }
    };

    fetchCalendar(); // Fetch calendar data if photographerId exists
  }, [photographerId]); // Run the effect when photographerId changes

  // Show loading message
  if (loading) {
    console.log("Loading calendar data...");
    return <div>Loading calendar...</div>;
  }

  // Show error message
  if (error) {
    console.log("Error:", error);
    return <div>Error: {error}</div>;
  }

  return (
    <div className="schedule-page">
      <Header />
      <div className="schedule-frame">
        <h2 className="schedule-title">Schedule Your Booking</h2>
        <div className="schedule-body">
          {/* Package Card Section */}
          <section>
            {packageData && (
              <PackageCard
                packageData={packageData}
                size="large"
                isSelected={true}
              />
            )}
          </section>

          {/* Call the PMCalendar component and pass calendarData */}
          {calendarData && <PMCalendar calendarData={calendarData} />}
        </div>
      </div>
    </div>
  );
};

export default ScheduleScreen;
