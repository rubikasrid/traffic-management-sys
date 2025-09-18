import AuthCard from "@/components/AuthCard";

export default function VerifyOTPPage() {
  return (
    <AuthCard>
      <div className="text-2xl font-bold text-gray-900 mb-3 text-center">
        Verify OTP
      </div>
      <div className="text-gray-600 text-base mb-2 text-center">
        Enter the 6-digit code sent to
      </div>
      <div className="text-gray-700 font-semibold mb-5 text-center">
        +91 8667582487
      </div>
      <form className="w-full flex flex-col gap-4">
        <label className="font-semibold text-gray-800 mb-1" htmlFor="otp">
          OTP Code
        </label>
        <input
          className="w-full px-4 py-3 text-center tracking-[0.5em] text-xl rounded-md border border-gray-300 bg-gray-50 outline-none focus:border-blue-500 focus:bg-white transition mb-1"
          type="text"
          id="otp"
          name="otp"
          placeholder="000000"
          pattern="[0-9]{6}"
          maxLength={6}
          required
        />
        <div className="text-sm text-gray-500 text-center">
          For demo purposes, use OTP: 123456
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-green-400 text-white text-lg font-semibold rounded-md shadow hover:from-blue-600 hover:to-green-500 transition mb-1"
        >
          Verify & Login&nbsp;&rarr;
        </button>
      </form>
      <div className="flex flex-col items-center gap-2 mt-4 text-sm">
        <button className="text-blue-600 hover:text-blue-700">
          Resend OTP
        </button>
        <button className="text-gray-500 hover:text-gray-600">
          Change mobile number
        </button>
      </div>
    </AuthCard>
  );
}
