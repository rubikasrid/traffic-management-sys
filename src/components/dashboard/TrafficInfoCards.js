"use client";

export default function TrafficInfoCards() {
  return (
    <>
      {/* Vehicle Queue Length Card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-blue-100/50 rounded-xl">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1z M16 16h3a1 1 0 001-1V9a1 1 0 00-1-1h-3a1 1 0 00-1 1v6a1 1 0 001 1z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">18 vehicles</h3>
          </div>
          <span className="text-sm text-green-600 font-medium">-28%</span>
        </div>
        <h4 className="text-gray-600 text-sm font-medium mb-1">
          Vehicle Queue Length
        </h4>
        <p className="text-sm text-gray-500">Average across all crossings</p>
      </div>

      {/* Pedestrian Wait Time Card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-blue-100/50 rounded-xl">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">38 seconds</h3>
          </div>
          <span className="text-sm text-green-600 font-medium">-35%</span>
        </div>
        <h4 className="text-gray-600 text-sm font-medium mb-1">
          Pedestrian Wait Time
        </h4>
        <p className="text-sm text-gray-500">Target: &lt;45s achieved</p>
      </div>

      {/* Daily Throughput Card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-blue-100/50 rounded-xl">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">12,450</h3>
          </div>
          <span className="text-sm text-green-600 font-medium">+24%</span>
        </div>
        <h4 className="text-gray-600 text-sm font-medium mb-1">
          Daily Throughput
        </h4>
        <p className="text-sm text-gray-500">People & vehicles processed</p>
      </div>

      {/* Active Crossings Card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-blue-100/50 rounded-xl">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">3 locations</h3>
          </div>
          <span className="text-sm text-blue-600 font-medium">Online</span>
        </div>
        <h4 className="text-gray-600 text-sm font-medium mb-1">
          Active Crossings
        </h4>
        <p className="text-sm text-gray-500">Bhubaneswar, Cuttack, Puri</p>
      </div>
    </>
  );
}
