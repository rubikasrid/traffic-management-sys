"use client";

const capabilities = [
  {
    id: 1,
    title: "AI-Powered Optimization",
    description: "Machine learning models predict and prevent congestion",
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM12 9v6m-3-3h6" />
      </svg>
    ),
    iconBg: "bg-blue-100"
  },
  {
    id: 2,
    title: "Scramble Crossing",
    description: "Special mode for festivals and high-density events",
    icon: (
      <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    iconBg: "bg-green-100"
  },
  {
    id: 3,
    title: "Event Integration",
    description: "Calendar-based traffic prediction for special events",
    icon: (
      <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    iconBg: "bg-purple-100"
  },
  {
    id: 4,
    title: "Safety First",
    description: "IoT sensors ensure pedestrian safety at all times",
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    iconBg: "bg-orange-100"
  }
];

export default function SystemCapabilities() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">System Capabilities</h2>
        <p className="text-sm text-gray-500">Advanced features for pedestrian-aware traffic management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {capabilities.map((capability) => (
          <div key={capability.id} className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50">
            <div className={`p-3 rounded-xl mb-4 ${capability.iconBg}`}>
              {capability.icon}
            </div>
            <h3 className="text-gray-900 font-medium mb-2">{capability.title}</h3>
            <p className="text-sm text-gray-500">{capability.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}