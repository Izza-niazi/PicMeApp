import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Images } from "../../constants/Images";
import "./PhotographerCard.css";

const buildImageCandidates = (p) => {
  const list = [];
  const pushIf = (v) => v && String(v).trim() && list.push(String(v).trim());

  pushIf(p?.profile_image_url);
  pushIf(p?.avatar_url);
  pushIf(p?.cover_photo_url);

  if (Array.isArray(p?.work_list)) {
    for (const w of p.work_list) {
      if (Array.isArray(w?.photos)) {
        const first = w.photos.find(Boolean);
        if (first) list.push(first);
      }
    }
  }
  return Array.from(new Set(list));
};

const PhotographerCard = ({ photographer }) => {
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);

  const candidates = useMemo(
    () => buildImageCandidates(photographer),
    [photographer]
  );
  const activeSrc = candidates[imgIdx] || "";
  const hasNetworkImage = Boolean(activeSrc);

  const name =
    photographer?.full_name || photographer?.name || "Unknown Photographer";
  const subtitle = "Photographer"; // ✅ fixed to always show "Photographer"
  const rating = Number(photographer?.average_rating ?? 0).toFixed(1);
  const reviews = photographer?.total_reviews ?? 0;

  const handleImgError = () => {
    if (imgIdx < candidates.length - 1) setImgIdx((i) => i + 1);
  };

  return (
    <div
      className="photographer-card"
      onClick={() =>
        photographer?.id && navigate(`/photographer/${photographer.id}`)
      }
    >
      <div className={`avatar-wrap ${!hasNetworkImage ? "default-icon" : ""}`}>
        {hasNetworkImage ? (
          <img
            src={activeSrc}
            alt="Photographer"
            className="photographer-avatar"
            onError={handleImgError}
            loading="lazy"
          />
        ) : (
          <img
            src={Images.Avatar}
            alt="Default avatar"
            className="photographer-avatar"
            loading="lazy"
          />
        )}
      </div>

      <h3>{name}</h3>
      <p className="subtitle">{subtitle}</p>

      <div className="rating-row" aria-label="rating">
        {typeof Images.Star === "string" ? (
          <img src={Images.Star} alt="star" className="star" />
        ) : (
          <Images.Star className="star" />
        )}
        <span className="rating-value">{rating}</span>
        <span className="reviews">({reviews} reviews)</span>
      </div>
    </div>
  );
};

export default PhotographerCard;
