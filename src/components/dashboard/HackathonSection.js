"use client";

const pilotLocations = [
  {
    id: 1,
    name: "Unit-I Market",
    city: "Bhubaneswar",
    status: "Active"
  },
  {
    id: 2,
    name: "Badambadi Crossing",
    city: "Cuttack",
    status: "Active"
  },
  {
    id: 3,
    name: "Temple Road Junction",
    city: "Puri",
    status: "Pilot"
  }
];

const achievements = [
  "Exceeds 10% commute time reduction target",
  "Pedestrian-focused AI optimization",
  "Scalable across Odisha's smart cities"
];

export default function HackathonSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Project Details */}
      <div className="lg:col-span-2 bg-[#0a192f] text-white rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-6">Smart India Hackathon 2025</h2>
        
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Problem Statement 25050 - Government of Odisha</h3>
          <ul className="space-y-3">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-200">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pilot Locations */}
      <div className="bg-[#0a192f] text-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Pilot Locations</h2>
        <div className="space-y-3">
          {pilotLocations.map((location) => (
            <div key={location.id} className="flex items-center justify-between p-3 bg-[#172a46] rounded-lg">
              <div>
                <h3 className="font-medium text-gray-100">{location.name}</h3>
                <p className="text-sm text-gray-400">{location.city}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                location.status === 'Active' 
                  ? 'bg-green-500/10 text-green-400' 
                  : 'bg-blue-500/10 text-blue-400'
              }`}>
                {location.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}