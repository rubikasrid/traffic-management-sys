"use client";

const metrics = [
  {
    id: 1,
    title: "Vehicle Queue Reduction",
    value: "28%",
    target: "Target: 10% (Exceeded)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    id: 2,
    title: "Avg. Wait Time",
    value: "38s",
    target: "Target: <45s (Achieved)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    id: 3,
    title: "Throughput Increase",
    value: "35%",
    target: "vs. Previous System",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    id: 4,
    title: "Compliance Rate",
    value: "92%",
    target: "Pedestrian Signal Adherence",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "text-orange-600",
    bgColor: "bg-orange-50"
  }
];

const alerts = [
  {
    id: 1,
    type: "warning",
    title: "High Pedestrian Volume",
    description: "Unusual pedestrian traffic detected at Unit-I Market crossing",
    location: "Bhubaneswar",
    time: "2 minutes ago",
    icon: (
      <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  },
  {
    id: 2,
    type: "success",
    title: "Queue Cleared",
    description: "Vehicle queue at Badambadi crossing reduced to optimal levels",
    location: "Cuttack",
    time: "5 minutes ago",
    icon: (
      <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 3,
    type: "info",
    title: "Event Prediction",
    description: "AI model predicts increased traffic for tomorrow's Jagannath Yatra",
    location: "Puri",
    time: "15 minutes ago",
    icon: (
      <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export default function PerformanceAnalytics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Performance Metrics */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Performance Analytics</h2>
              <p className="text-sm text-gray-500">System effectiveness metrics</p>
            </div>
            <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.map((metric) => (
              <div key={metric.id} className={`p-4 rounded-xl ${metric.bgColor} border border-gray-100`}>
                <div className="flex items-center justify-between mb-3">
                  <div className={`${metric.color}`}>
                    {metric.icon}
                  </div>
                  <h3 className={`text-2xl font-bold ${metric.color}`}>{metric.value}</h3>
                </div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">{metric.title}</h4>
                <p className="text-xs text-gray-500">{metric.target}</p>
              </div>
            ))}
          </div>

          {/* Performance Trends */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Performance Trends</h3>
            <p className="text-xs text-gray-500 mb-4">Showing 7 days of data</p>
            <div className="grid grid-cols-3 gap-4 h-24">
              <div className="bg-green-100 rounded-lg"></div>
              <div className="bg-blue-100 rounded-lg"></div>
              <div className="bg-purple-100 rounded-lg"></div>
              <div className="text-xs text-center text-gray-600">Vehicle Flow</div>
              <div className="text-xs text-center text-gray-600">Pedestrian Flow</div>
              <div className="text-xs text-center text-gray-600">Wait Times</div>
            </div>
          </div>
        </div>
      </div>

      {/* System Alerts */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">System Alerts</h2>
            <p className="text-sm text-gray-500">Real-time notifications and updates</p>
          </div>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-4 rounded-xl ${
              alert.type === 'warning' ? 'bg-yellow-50' :
              alert.type === 'success' ? 'bg-green-50' :
              'bg-blue-50'
            }`}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">{alert.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-gray-900">{alert.title}</h3>
                    <span className="text-xs text-gray-500">{alert.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{alert.description}</p>
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-xs text-gray-500">{alert.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 mt-4">
            View All Alerts
          </button>
        </div>
      </div>
    </div>
  );
}