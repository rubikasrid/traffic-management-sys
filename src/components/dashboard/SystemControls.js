"use client";

export default function SystemControls() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          System Controls
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Manual overrides and special modes
        </p>

        <div className="space-y-4">
          {/* Scramble Crossing Mode */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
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
            <button className="px-3 py-1 text-sm text-gray-600 bg-gray-200 rounded-full">
              Inactive
            </button>
          </div>

          {/* Manual Override */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <svg
                  className="h-6 w-6 text-orange-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">
                  Manual Override
                </h4>
                <p className="text-xs text-gray-500">
                  Take control in emergency situations
                </p>
              </div>
            </div>
            <button className="px-3 py-1 text-sm text-gray-600 bg-gray-200 rounded-full">
              Auto Mode
            </button>
          </div>

          {/* Upcoming Events */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Upcoming Events
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-green-600">Jagannath Yatra</span>
                <span className="text-gray-500">Tomorrow</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-blue-600">School Hours Peak</span>
                <span className="text-gray-500">Daily 8-9 AM</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Quick Actions
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <button className="px-4 py-2 bg-green-100 text-green-700 rounded-md text-sm hover:bg-green-200">
                Start
              </button>
              <button className="px-4 py-2 bg-red-100 text-red-700 rounded-md text-sm hover:bg-red-200">
                Stop
              </button>
              <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200">
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
