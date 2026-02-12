"use client";

import React, { useState } from "react";
import { Check, Loader2, Calendar, CreditCard } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import useGetActiveSubscription from "@/hooks/freelancer/useGetActiveSubscription";
import { useSelector } from "react-redux";

const PRIMARY = "#146fb9";

/* ✅ ONLY ONE PLAN */
const plan = {
  id: "Basic",
  name: "Pro Freelancer Plan",
  description: "Unlock full access and grow your freelance career",
  prices: {
    monthly: 599,
    halfYearly: 2999,
    yearly: 4999,
  },
  features: [
    "Unlimited Job Applications",
    "High Profile Visibility",
    "Priority Support",
    "Advanced Analytics Dashboard",
  ],
};

export default function PricingPage() {
  useGetActiveSubscription();
  const { activeSubscription } = useSelector((store) => store.auth);

  const [billing, setBilling] = useState("monthly");
  const [loading, setLoading] = useState(false);

  /* ---------------- Razorpay Loader ---------------- */
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  /* ---------------- Buy Subscription ---------------- */
  const handleBuySubscription = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "/api/freelancer/buySubscription/createOrder",
        {
          subscriptionType: plan.id,
          billingCycle: billing,
        },
        { withCredentials: true }
      );

      if (!res.data.success) {
        toast.error(res.data.message || "Failed to create order");
        return;
      }

      const { order } = res.data;

      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        toast.error("Failed to load Razorpay");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        amount: order.amount,
        currency: "INR",
        name: "Your Platform Name",
        description: `${plan.name} - ${billing}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              "/api/freelancer/buySubscription/verifyPayment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              { withCredentials: true }
            );

            if (verifyRes.data.success) {
              toast.success("Subscription activated successfully 🎉");
              window.location.reload();
            } else {
              toast.error(
                verifyRes.data.message || "Payment verification failed"
              );
            }
          } catch {
            toast.error("Payment verification failed");
          }
        },
        theme: { color: PRIMARY },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* =======================================================
     ✅ IF ACTIVE SUBSCRIPTION EXISTS → SHOW THIS INSTEAD
  ======================================================= */

  if (activeSubscription) {
    const startDate = new Date(
      activeSubscription.subscriptionStart
    ).toLocaleDateString();

    const endDate = new Date(
      activeSubscription.subscriptionEnds
    ).toLocaleDateString();

    return (
      <div className="min-h-screen bg-slate-50 px-4 py-14 flex items-center justify-center">
        <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-2xl border">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                🎉 Active Subscription
              </h2>
              <p className="text-slate-500 mt-1">
                Your subscription is currently active.
              </p>
            </div>

            <div
              className="px-4 py-2 text-white rounded-full text-sm font-semibold"
              style={{ backgroundColor: PRIMARY }}
            >
              {activeSubscription.billingCycle}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
              <CreditCard size={20} color={PRIMARY} />
              <div>
                <p className="text-sm text-slate-500">Amount Paid</p>
                <p className="font-semibold text-slate-800">
                  {activeSubscription.currency}{" "}
                  {activeSubscription.amount}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
              <Calendar size={20} color={PRIMARY} />
              <div>
                <p className="text-sm text-slate-500">Valid Till</p>
                <p className="font-semibold text-slate-800">
                  {endDate}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Started On</p>
              <p className="font-semibold text-slate-800">
                {startDate}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Status</p>
              <p className="font-semibold text-green-600">
                {activeSubscription.paymentStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =======================================================
     🚀 OTHERWISE SHOW PRICING PAGE
  ======================================================= */

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-14">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800">
            Upgrade Your Plan
          </h1>
          <p className="mt-3 text-slate-600">
            Choose the duration that fits your needs.
          </p>

          <div className="mt-8 inline-flex rounded-full bg-white shadow-sm border p-1">
            {["monthly", "halfYearly", "yearly"].map((type) => (
              <button
                key={type}
                onClick={() => setBilling(type)}
                className={`px-5 py-2 text-sm font-medium rounded-full transition cursor-pointer ${
                  billing === type
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-800"
                }`}
                style={
                  billing === type ? { backgroundColor: PRIMARY } : {}
                }
              >
                {type === "monthly" && "Monthly"}
                {type === "halfYearly" && "6 Months"}
                {type === "yearly" && "Yearly"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-2xl shadow-md border p-10 w-full max-w-md">
            <h3 className="text-2xl font-semibold text-slate-800">
              {plan.name}
            </h3>

            <div className="mt-6">
              <span className="text-4xl font-bold text-slate-900">
                ₹{plan.prices[billing]}
              </span>
              <span className="text-slate-500 text-sm ml-2">
                /{billing}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <Check size={18} style={{ color: PRIMARY }} />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={handleBuySubscription}
              disabled={loading}
              className="mt-8 w-full py-3 rounded-xl font-medium text-white transition cursor-pointer flex justify-center items-center"
              style={{ backgroundColor: PRIMARY }}
            >
              {loading && (
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
              )}
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
