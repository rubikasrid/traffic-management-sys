"use client";
import { useState } from "react";
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

const Map = dynamic(
  () => import("./Map"),
  { ssr: false }
);

export default function TrafficMap() {
  const locations = [
    {
      id: 1,
      name: "Unit-I Market",
      city: "Bhubaneswar",
      status: "Active",
      coordinates: [20.2961, 85.8245],
    },
    {
      id: 2,
      name: "Badambadi Crossing",
      city: "Cuttack",
      status: "Active",
      coordinates: [20.4625, 85.8831],
    },
    {
      id: 3,
      name: "Temple Road Junction",
      city: "Puri",
      status: "Pilot",
      coordinates: [19.8135, 85.8312],
    },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            Odisha Traffic Control Network
          </h3>
          <p className="text-sm text-gray-500">
            Real-time monitoring across smart cities
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
            Overview
          </button>
          <button className="text-gray-700 px-4 py-2 rounded-md text-sm">
            Detailed
          </button>
        </div>
      </div>
      <div className="h-[400px] bg-gray-100 rounded-lg relative">
        <Map locations={locations} />
      </div>
    </div>
  );
}