"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "00:00", vehicles: 60, pedestrians: 20 },
  { time: "04:00", vehicles: 45, pedestrians: 15 },
  { time: "08:00", vehicles: 120, pedestrians: 80 },
  { time: "12:00", vehicles: 100, pedestrians: 60 },
  { time: "16:00", vehicles: 140, pedestrians: 90 },
  { time: "20:00", vehicles: 80, pedestrians: 40 },
  { time: "23:59", vehicles: 50, pedestrians: 25 },
];

export default function PerformanceChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Traffic Performance
        </h3>
        <p className="text-sm text-gray-500">
          24-hour monitoring of vehicles and pedestrians
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="vehicles"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="pedestrians"
              stroke="#7c3aed"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
