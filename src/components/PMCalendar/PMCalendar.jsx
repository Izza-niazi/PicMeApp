import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import PMButton from "../PMButton";
import "./PMCalendar.css";

const PMCalendar = ({ calendarData }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [isContinueEnabled, setIsContinueEnabled] = useState(false);
  const [error, setError] = useState("");
  const [hoveredDate, setHoveredDate] = useState(null);

  // Debug effect to log incoming data
  useEffect(() => {
    console.group("Calendar Data Received");
    console.log("Full Calendar Data:", calendarData);
    if (calendarData) {
      console.log(
        "Availabilities:",
        calendarData.availabilities?.map(
          (a) => `${a.start_date} to ${a.end_date} (ID: ${a.id})`
        )
      );
      console.log(
        "Unavailabilities:",
        calendarData.unavailabilities?.map(
          (u) => `${u.start_date} to ${u.end_date} (ID: ${u.id})`
        )
      );
      console.log(
        "In Progress:",
        calendarData.in_progress?.map(
          (i) => `${i.start_date} to ${i.end_date} (ID: ${i.id})`
        )
      );
      console.log(
        "Upcoming:",
        calendarData.upcoming?.map(
          (u) => `${u.start_date} to ${u.end_date} (ID: ${u.id})`
        )
      );
    }
    console.groupEnd();
  }, [calendarData]);

  const validateSelection = () => {
    if (!fromDate || !toDate) return false;
    const valid = new Date(toDate) >= new Date(fromDate);
    console.log(
      `Validation: ${fromDate.toDateString()} to ${toDate.toDateString()} = ${valid}`
    );
    return valid;
  };

  const isDateAvailable = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    let isAvailable = false;

    // Check availabilities
    if (calendarData?.availabilities) {
      isAvailable = calendarData.availabilities.some((avail) => {
        const available =
          dateStr >= avail.start_date && dateStr <= avail.end_date;
        if (available) {
          console.log(
            `✅ ${dateStr} is available (Range: ${avail.start_date} to ${avail.end_date})`
          );
        }
        return available;
      });
    }

    // Check against unavailabilities
    if (calendarData?.unavailabilities) {
      const isUnavailable = calendarData.unavailabilities.some((unavail) => {
        const unavailable =
          dateStr >= unavail.start_date && dateStr <= unavail.end_date;
        if (unavailable) {
          console.log(
            `❌ ${dateStr} is unavailable (Range: ${unavail.start_date} to ${unavail.end_date})`
          );
        }
        return unavailable;
      });
      if (isUnavailable) return false;
    }

    return isAvailable;
  };

  const getDateStatus = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    const status = {
      isAvailable: false,
      isInProgress: false,
      isUpcoming: false,
      isUnavailable: false,
      isSelected: false,
      isInRange: false,
      isHovered: false,
      isRangeStart: false,
      isRangeEnd: false,
      isRangeMiddle: false,
    };

    // Check availability first
    status.isAvailable = isDateAvailable(date);

    // Check other statuses
    if (calendarData?.in_progress) {
      status.isInProgress = calendarData.in_progress.some(
        (d) => dateStr >= d.start_date && dateStr <= d.end_date
      );
    }

    if (calendarData?.upcoming) {
      status.isUpcoming = calendarData.upcoming.some(
        (d) => dateStr >= d.start_date && dateStr <= d.end_date
      );
    }

    if (calendarData?.unavailabilities) {
      status.isUnavailable = calendarData.unavailabilities.some(
        (d) => dateStr >= d.start_date && dateStr <= d.end_date
      );
    }

    // Selection status
    if (fromDate) {
      status.isRangeStart = dateStr === fromDate.toISOString().split("T")[0];
    }
    if (toDate) {
      status.isRangeEnd = dateStr === toDate.toISOString().split("T")[0];
    }
    status.isSelected = status.isRangeStart || status.isRangeEnd;

    // Range status
    if (fromDate && toDate) {
      status.isInRange = date >= new Date(fromDate) && date <= new Date(toDate);
      status.isRangeMiddle =
        status.isInRange && !status.isRangeStart && !status.isRangeEnd;
    }

    // Hover status
    if (hoveredDate && fromDate && !toDate) {
      status.isHovered =
        (date > fromDate && date <= hoveredDate) ||
        (date < fromDate && date >= hoveredDate);
    }

    console.log(`📅 ${dateStr} Status:`, {
      Available: status.isAvailable,
      Unavailable: status.isUnavailable,
      "In Progress": status.isInProgress,
      Upcoming: status.isUpcoming,
      Selected: status.isSelected,
      "In Range": status.isInRange,
      Hovered: status.isHovered,
      "Range Start": status.isRangeStart,
      "Range End": status.isRangeEnd,
      "Range Middle": status.isRangeMiddle,
    });

    return status;
  };

  const handleDateClick = (date) => {
    console.log("Clicked Date:", date.toDateString());
    const status = getDateStatus(date);

    if (status.isUnavailable || status.isInProgress || status.isUpcoming) {
      console.warn("Cannot select this date - restricted");
      return;
    }

    if (!status.isAvailable) {
      console.warn("Cannot select this date - not available");
      return;
    }

    if (!fromDate || (fromDate && toDate)) {
      console.log("Setting new fromDate:", date);
      setFromDate(date);
      setToDate(null);
    } else if (fromDate && !toDate) {
      if (date > fromDate) {
        console.log("Setting toDate:", date);
        setToDate(date);
      } else {
        console.log("Swapping dates - new fromDate:", date);
        setToDate(fromDate);
        setFromDate(date);
      }
    }
  };

  const handleDateHover = (date) => {
    if (fromDate && !toDate) {
      setHoveredDate(date);
    }
  };

  const handleContinueClick = () => {
    if (validateSelection()) {
      console.log("✅ Valid selection - Proceeding with:", {
        from: fromDate.toISOString().split("T")[0],
        to: toDate.toISOString().split("T")[0],
      });
      // Proceed with booking
    } else {
      const errMsg =
        "Please select a valid date range (end date must be after start date)";
      console.error("❌", errMsg);
      setError(errMsg);
    }
  };

  useEffect(() => {
    setIsContinueEnabled(validateSelection());
    setError("");
  }, [fromDate, toDate]);

  return (
    <div className="pm-calendar-container">
      <h2 className="calendar-title">Select Your Booking Dates</h2>

      <div className="date-selector-container">
        <div className="date-picker">
          <label className="date-label">Start Date</label>
          <input
            type="date"
            value={fromDate?.toISOString().slice(0, 10) || ""}
            onChange={(e) => setFromDate(new Date(e.target.value))}
            className="date-input"
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div className="date-picker">
          <label className="date-label">End Date</label>
          <input
            type="date"
            value={toDate?.toISOString().slice(0, 10) || ""}
            onChange={(e) => setToDate(new Date(e.target.value))}
            className="date-input"
            min={
              fromDate?.toISOString().split("T")[0] ||
              new Date().toISOString().split("T")[0]
            }
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="calendar-wrapper">
        <Calendar
          onChange={handleDateClick}
          value={fromDate || toDate}
          onActiveStartDateChange={({ activeStartDate }) =>
            setHoveredDate(null)
          }
          tileClassName={({ date, view }) => {
            if (view !== "month") return "";
            const {
              isAvailable,
              isInProgress,
              isUpcoming,
              isUnavailable,
              isSelected,
              isInRange,
              isHovered,
              isRangeStart,
              isRangeEnd,
              isRangeMiddle,
            } = getDateStatus(date);

            let classes = [];
            if (isSelected) classes.push("selected-date");
            if (isUnavailable) classes.push("unavailable-date");
            if (isInProgress) classes.push("in-progress-date");
            if (isUpcoming) classes.push("upcoming-date");
            if (isAvailable) classes.push("available-date");
            if (isInRange) classes.push("in-range-date");
            if (isHovered) classes.push("hover-range-date");
            if (isRangeStart) classes.push("range-start-date");
            if (isRangeEnd) classes.push("range-end-date");
            if (isRangeMiddle) classes.push("range-middle-date");
            return classes.join(" ");
          }}
          tileDisabled={({ date, view }) => {
            if (view !== "month") return true;
            const status = getDateStatus(date);
            return (
              !status.isAvailable ||
              status.isUnavailable ||
              status.isInProgress ||
              status.isUpcoming
            );
          }}
          onMouseOver={(e) => {
            const dateElement = e.target.closest(".react-calendar__tile");
            if (dateElement && dateElement.dataset.date) {
              handleDateHover(new Date(dateElement.dataset.date));
            }
          }}
          minDetail="month"
          prev2Label={null}
          next2Label={null}
          navigationLabel={({ date }) => (
            <span className="navigation-label">
              {date.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </span>
          )}
        />
      </div>

      <div className="legend-container">
        <div className="legend-item">
          <div className="legend-color available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-color selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="legend-color unavailable"></div>
          <span>Unavailable</span>
        </div>
        <div className="legend-item">
          <div className="legend-color in-progress"></div>
          <span>In Progress</span>
        </div>
        <div className="legend-item">
          <div className="legend-color upcoming"></div>
          <span>Upcoming</span>
        </div>
        <div className="legend-item">
          <div className="legend-color in-range"></div>
          <span>Selected Range</span>
        </div>
      </div>

      <PMButton
        type="filled"
        onClick={handleContinueClick}
        disabled={!isContinueEnabled}
        className="continue-button"
      >
        Continue to Booking
      </PMButton>
    </div>
  );
};

export default PMCalendar;
