"use client";

export default function StatsOverview() {
  const stats = [
    {
      id: 1,
      name: "Active Crossings",
      value: "3",
    },
    {
      id: 2,
      name: "Queue Reduction",
      value: "28%",
    },
    {
      id: 3,
      name: "Avg Wait Time",
      value: "38s",
    },
    {
      id: 4,
      name: "Compliance Rate",
      value: "92%",
    },
  ];

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 text-white px-8 py-12 rounded-xl">
        <h1 className="text-4xl font-bold mb-4">
          Smart Pedestrian Crossing System
        </h1>
        <p className="text-lg opacity-90 max-w-4xl mb-12">
          AI-powered traffic management system for Odisha&apos;s smart cities initiative. Reducing commute
          times by 28% and pedestrian wait times to under 45 seconds.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <dt className="text-4xl font-bold mb-2">{stat.value}</dt>
              <dd className="text-sm text-white/80">{stat.name}</dd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
