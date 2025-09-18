export default function AuthCard({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-green-500">
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg w-full max-w-md px-8 py-12 flex flex-col items-center backdrop-blur-md mt-10">
        <div className="w-full bg-gradient-to-br from-blue-600 to-green-500 rounded-t-xl flex flex-col items-center pt-6 pb-4 -mt-8 mb-5">
          <svg
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true"
            className="w-12 h-12 mb-2 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 12v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9a9 9 0 1 1 18 0z"
            />
          </svg>
          <div className="text-lg font-bold text-white text-center">
            Smart Pedestrian Crossing
          </div>
          <div className="text-sm text-blue-100 text-center">
            Government of Odisha • SIH 2025
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
