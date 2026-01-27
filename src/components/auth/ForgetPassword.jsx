"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is required");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post("/api/forgetPassword", {
        email,
      });

      if (data?.success) {
        toast.success(data.message || "OTP sent to your email");
        // redirect to reset password page
        router.push(`/reset-password?email=${email}`);
        // Optional: redirect to verify-otp page
        // router.push(`/verify-otp?email=${email}`);
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Forgot Password
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter your registered email address. We’ll send you a one-time
            password (OTP).
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2164f3] focus:border-[#2164f3] transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white font-medium transition cursor-pointer
              ${loading ? "bg-[#2164f3]/70" : "bg-[#2164f3] hover:bg-[#1b54cc]"}
            `}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Remember your password?{" "}
            <span
              onClick={() => router.push("/login")}
              className="text-[#2164f3] cursor-pointer hover:underline"
            >
              Go back to login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
