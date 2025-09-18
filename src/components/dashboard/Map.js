"use client";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Create a colored marker icon
const createMarkerIcon = (status) => {
  return L.divIcon({
    className: "custom-div-icon",
    html: `
      <div class="marker-pin ${
        status === "Active"
          ? "bg-green-500"
          : status === "Warning"
          ? "bg-yellow-500"
          : "bg-blue-500"
      } w-4 h-4 rounded-full border-2 border-white shadow-md"></div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8],
  });
};

const defaultLocations = [
  {
    id: 1,
    name: "Master Road Junction",
    city: "Bhubaneswar",
    coordinates: [20.2961, 85.8245],
    status: "Active",
  },
  {
    id: 2,
    name: "City Square",
    city: "Cuttack",
    coordinates: [20.4625, 85.883],
    status: "Warning",
  },
  {
    id: 3,
    name: "Beach Road",
    city: "Puri",
    coordinates: [19.8135, 85.8312],
    status: "Active",
  },
];

export default function Map({ locations = defaultLocations }) {
  return (
    <MapContainer
      center={[20.2961, 85.8245]}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {locations.map((location) => (
        <Marker
          key={location.id}
          position={location.coordinates}
          icon={createMarkerIcon(location.status)}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-medium">{location.name}</h3>
              <p className="text-sm text-gray-600">{location.city}</p>
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs ${
                  location.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : location.status === "Warning"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {location.status}
              </span>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
