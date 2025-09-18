"use client";

export default function SystemControls() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="space-y-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              System Controls
            </h2>
            <p className="text-sm text-gray-500">
              Manual overrides and special modes
            </p>
          </div>

          <div className="space-y-3 mt-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <svg
                      className="h-5 w-5 text-purple-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Scramble Crossing Mode
                    </h3>
                    <p className="text-xs text-gray-500">
                      Special mode for festivals and events
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                  Inactive
                </span>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <svg
                      className="h-5 w-5 text-orange-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Manual Override
                    </h3>
                    <p className="text-xs text-gray-500">
                      Take control for emergency situations
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                  Auto Mode
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button className="flex-1 px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors">
              Start
            </button>
            <button className="flex-1 px-4 py-2 bg-red-100 text-red-600 text-sm font-medium rounded-lg hover:bg-red-200 transition-colors">
              Stop
            </button>
            <button className="flex-1 px-4 py-2 bg-blue-100 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-200 transition-colors">
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">System Alerts</h2>
          <p className="text-sm text-gray-500">
            Real-time notifications and updates
          </p>
        </div>

        <div className="space-y-3 mt-4">
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  High Pedestrian Volume
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Unusual pedestrian traffic detected at Unit-I Market crossing
                </p>
                <div className="flex items-center mt-2">
                  <span className="flex items-center text-xs text-gray-500">
                    <svg
                      className="h-4 w-4 text-gray-400 mr-1"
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
                    </svg>
                    Bhubaneswar
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    2 minutes ago
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Queue Cleared
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Vehicle queue at Badambadi crossing reduced to optimal levels
                </p>
                <div className="flex items-center mt-2">
                  <span className="flex items-center text-xs text-gray-500">
                    <svg
                      className="h-4 w-4 text-gray-400 mr-1"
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
                    </svg>
                    Cuttack
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    5 minutes ago
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 transition-colors">
          View All Alerts
        </button>
      </div>
    </div>
  );
}
