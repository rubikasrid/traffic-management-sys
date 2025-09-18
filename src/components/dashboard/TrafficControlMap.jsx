"use client";

import dynamic from "next/dynamic";
const Map = dynamic(() => import("./Map.jsx"), {
  loading: () => (
    <div className="flex items-center justify-center w-full h-full bg-gray-50">
      <div className="text-gray-500">Loading map...</div>
    </div>
  ),
  ssr: false,
});

export default function TrafficControlMap() {
  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-6 border-b border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Odisha Traffic Control Network
            </h2>
            <p className="text-sm text-gray-500">
              Real-time monitoring across smart cities
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
              Overview
            </button>
            <button className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium">
              Detailed
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Manual overrides and special modes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        <div className="lg:col-span-2 rounded-xl overflow-hidden relative min-h-[400px]">
          <div className="absolute inset-0">
            <Map />
          </div>

          <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-sm z-[1000]">
            <p className="text-xs font-medium text-gray-900 mb-2">
              Status Legend
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Optimal</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Warning</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50/50 rounded-xl p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Network Stats
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Locations:</span>
                <span className="text-sm font-medium text-gray-900">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Throughput:</span>
                <span className="text-sm font-medium text-gray-900">
                  780/hr
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">System Uptime:</span>
                <span className="text-sm font-medium text-green-600">
                  99.8%
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Scramble Crossing Mode
                    </h3>
                    <p className="text-xs text-gray-500">
                      Special mode for festivals and events
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Inactive</span>
              </div>
              <p className="text-sm text-gray-600">
                Allows pedestrians to cross in all directions
              </p>
            </div>

            <div className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Manual Override
                    </h3>
                    <p className="text-xs text-gray-500">
                      Take control of signal timing
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Auto Mode</span>
              </div>
              <p className="text-sm text-gray-600">For emergency situations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
