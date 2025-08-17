import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./PhotographerMap.css";
import { useNavigate } from "react-router-dom";

import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// Configure default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconUrl, shadowUrl: iconShadow });

const toNum = (v, def = null) => {
  const n = typeof v === "string" ? parseFloat(v) : v;
  return Number.isFinite(n) ? n : def;
};

const PhotographerMap = ({
  photographers = [],
  center = [31.5204, 74.3587],
  searchQuery,
}) => {
  const navigate = useNavigate();

  return (
    <div className="photographer-map-wrapper">
      <MapContainer
        center={center}
        zoom={searchQuery ? 14 : 12}
        scrollWheelZoom={true}
        className="photographer-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {photographers.map((item, index) => {
          // Support both shapes: {photographer, latitude, longitude} OR flat photographer object
          const ph = item?.photographer || item || {};
          const lat = toNum(item?.latitude ?? ph?.latitude);
          const lng = toNum(item?.longitude ?? ph?.longitude);

          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

          const id = ph?.id;
          const name = ph?.full_name || ph?.name || "Unnamed Photographer";
          const locText =
            item?.location || ph?.location || "No location specified";
          const typeText = ph?.type ? `Type: ${ph.type}` : "";

          return (
            <Marker
              key={`${id || "ph"}-${index}`}
              position={[lat, lng]}
              eventHandlers={{
                click: () => {
                  if (id) navigate(`/photographer/${id}`);
                },
              }}
            >
              <Popup>
                <strong
                  style={{ cursor: id ? "pointer" : "default" }}
                  onClick={() => id && navigate(`/photographer/${id}`)}
                >
                  {name}
                </strong>
                <br />
                {locText}
                {typeText && (
                  <>
                    <br />
                    {typeText}
                  </>
                )}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default PhotographerMap;
