export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-green-500">
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg w-full max-w-md px-8 py-12 flex flex-col items-center backdrop-blur-md ">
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
        <div className="text-2xl font-bold text-gray-900 mb-3 text-center">
          Welcome Back
        </div>
        <div className="text-gray-600 text-base mb-5 text-center">
          Enter your mobile number to access the dashboard
        </div>
        <form className="w-full flex flex-col gap-4">
          <label className="font-semibold text-gray-800 mb-1" htmlFor="mobile">
            Mobile Number
          </label>
          <div className="relative w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 10h.01M7 14h.01M11 10h2v4h-2z"
                />
              </svg>
            </span>
            <input
              className="w-full pl-10 pr-4 py-3 rounded-md border border-gray-300 bg-gray-50 text-base outline-none focus:border-blue-500 focus:bg-white transition mb-1"
              type="tel"
              id="mobile"
              name="mobile"
              placeholder="Enter 10-digit mobile number"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>
          <div className="text-sm text-gray-500 mb-2">
            We&#39;ll send you an OTP to verify your identity
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-green-400 text-white text-lg font-semibold rounded-md shadow hover:from-blue-600 hover:to-green-500 transition mb-1"
          >
            Send OTP&nbsp;&rarr;
          </button>
        </form>
        <div className="text-xs text-gray-400 text-center mt-3">
          By continuing, you agree to the Government of Odisha&#39;s terms of
          service
        </div>
      </div>
    </div>
  );
}
