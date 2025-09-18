"use client";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with Next.js
const icon = L.icon({
  iconUrl: '/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: '/marker-shadow.png',
  shadowSize: [41, 41],
});

// Odisha cities with their coordinates
const cities = [
  { name: "Bhubaneswar", position: [20.2961, 85.8245], status: "optimal" },
  { name: "Cuttack", position: [20.4625, 85.8830], status: "active" },
  { name: "Puri", position: [19.8135, 85.8312], status: "active" },
  { name: "Rourkela", position: [22.2604, 84.8536], status: "optimal" },
  { name: "Sambalpur", position: [21.4669, 83.9756], status: "warning" },
  { name: "Berhampur", position: [19.3150, 84.7941], status: "warning" }
];

const getStatusColor = (status) => {
  switch (status) {
    case 'optimal': return 'bg-green-500';
    case 'active': return 'bg-blue-500';
    default: return 'bg-yellow-500';
  }
};

export default function Map() {
  const center = [20.2961, 85.8245]; // Centered on Bhubaneswar

  return (
    <MapContainer
      center={center}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {cities.map((city) => (
        <Marker
          key={city.name}
          position={city.position}
          icon={L.divIcon({
            className: 'custom-marker',
            html: `
              <div class="relative">
                <div class="w-4 h-4 rounded-full ${getStatusColor(city.status)} animate-pulse"></div>
                <div class="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs bg-white rounded-full shadow-md">
                    ${city.name}
                  </span>
                </div>
              </div>
            `,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
          })}
        >
          <Popup>
            <div className="text-center p-2">
              <h3 className="font-medium text-gray-900">{city.name}</h3>
              <div className={`inline-flex items-center gap-1 mt-1 ${
                city.status === 'optimal' ? 'text-green-600' :
                city.status === 'active' ? 'text-blue-600' :
                'text-yellow-600'
              }`}>
                <div className={`w-2 h-2 rounded-full ${getStatusColor(city.status)}`}></div>
                <span className="text-sm capitalize">{city.status}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}