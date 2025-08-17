import React, { useMemo, useState } from "react";
import { Images } from "../../constants/Images"; // Ensure this path is correct
import "./ReviewCard.css";

// Function to build the list of image candidates for fallback
const buildImageCandidates = (avatarUrl) => {
  const list = [];
  const pushIf = (v) => v && String(v).trim() && list.push(String(v).trim());

  pushIf(avatarUrl); // Push avatarUrl from API
  pushIf(Images.Avatar); // Push default avatar from constants

  return Array.from(new Set(list)); // Ensure unique list of image candidates
};

const IconImg = ({ srcOrCmp, alt, className }) => {
  if (!srcOrCmp) return null;
  return typeof srcOrCmp === "string" ? (
    <img src={srcOrCmp} alt={alt || ""} className={className} />
  ) : (
    React.createElement(srcOrCmp, { className, "aria-label": alt })
  );
};

const ReviewCard = ({
  reviewerName,
  reviewText = "",
  date,
  rating = 0,
  avatarUrl,
  maxLines = 3, // desktop/tablet visible lines before "more"
}) => {
  const [expanded, setExpanded] = useState(false);
  const [imgIdx, setImgIdx] = useState(0); // State to handle fallback image index

  // Build image candidates based on avatarUrl and default image
  const candidates = useMemo(
    () => buildImageCandidates(avatarUrl),
    [avatarUrl]
  );
  const activeSrc = candidates[imgIdx] || "";
  const hasNetworkImage = Boolean(activeSrc);

  const safeName = reviewerName || "Anonymous";
  const starRating = Math.min(5, Math.max(0, rating)); // Ensure rating is between 0-5
  const fullStars = Math.floor(starRating);
  const hasHalfStar = starRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const isLongReview = reviewText.length > 100; // Check if review exceeds maxLength

  const handleImgError = () => {
    if (imgIdx < candidates.length - 1) setImgIdx((i) => i + 1); // Switch to next image if current one fails
  };

  return (
    <div className={`review-card ${expanded ? "expanded" : ""}`}>
      <div className="reviewer-info">
        <div className="reviewer-left">
          {hasNetworkImage ? (
            <img
              src={activeSrc}
              alt={`${safeName} avatar`}
              className="reviewer-avatar"
              onError={handleImgError} // Error handling to switch to next image
              loading="lazy"
            />
          ) : (
            <img
              src={Images.Avatar} // Default fallback avatar from constants
              alt="Default avatar"
              className="reviewer-avatar"
              loading="lazy"
            />
          )}
          <span className="reviewer-name">{safeName}</span>
        </div>
        {date && <span className="review-date">{date}</span>}
      </div>

      <div className="spacing">
        <div
          className="review-rating"
          aria-label={`Rating: ${starRating} out of 5`}
          role="img"
        >
          {/* Full stars */}
          {Array.from({ length: fullStars }).map((_, i) => (
            <IconImg
              key={`full-${i}`}
              srcOrCmp={Images?.Star}
              alt="full star"
              className="star-icon filled"
            />
          ))}

          {/* Half star if needed */}
          {hasHalfStar && (
            <IconImg
              key="half"
              srcOrCmp={Images?.StarHalf} // You'll need a half-star image in your Images constant
              alt="half star"
              className="star-icon half"
            />
          )}

          {/* Empty stars */}
          {Array.from({ length: emptyStars }).map((_, i) => (
            <IconImg
              key={`empty-${i}`}
              srcOrCmp={Images?.StarEmpty} // You'll need an empty star image in your Images constant
              alt="empty star"
              className="star-icon empty"
            />
          ))}
        </div>

        <p
          className="review-text"
          style={expanded ? undefined : { WebkitLineClamp: maxLines }}
        >
          {reviewText}
        </p>

        {isLongReview && (
          <button
            type="button"
            className="review-toggle"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "less" : "… more"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;
