import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconLocation from "../assets/images/icon-location.svg";

// Fix for default marker icon issues in Leaflet with bundlers
// We are using a custom SVG icon anyway, so we define it here.
const customIcon = new L.Icon({
  iconUrl: iconLocation,
  iconSize: [46, 56],
  iconAnchor: [23, 56],
});

// Component to update map center when coordinates change
const ChangeView = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

const Map = ({ position }) => {
  // Default position (London) if none provided, though App should handle this
  const center = position || [51.505, -0.09];

  return (
    <div className="relative w-full h-[calc(100vh-300px)] sm:h-[calc(100vh-280px)] z-0">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false} // We can add this back if needed, but design often hides it or moves it
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center} icon={customIcon} />
        <ChangeView center={center} />
      </MapContainer>
    </div>
  );
};

export default Map;
