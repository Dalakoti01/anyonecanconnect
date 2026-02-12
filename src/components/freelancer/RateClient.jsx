"use client";

import React, { useState } from "react";
import { Star, Send, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useParams, useRouter } from "next/navigation";

const RateClient = () => {
  const { id } = useParams(); // jobId
  const router = useRouter();

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const StarRating = ({ value, onChange }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <button key={i} onClick={() => onChange(i + 1)}>
          <Star
            className={`w-8 h-8 ${
              i < value ? "text-blue-500 fill-current" : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );

  const submitHandler = async () => {
    if (!rating || !feedback) {
      toast.error("Rating and feedback are required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `/api/user/rateClient/${id}`,
        { rating, feedback },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        router.push("/freelancer/my-project");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full">
        <h1 className="text-2xl font-bold text-center mb-2">
          Rate Your Client
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Your feedback helps improve the platform
        </p>

        <div className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Overall Rating
            </label>
            <StarRating value={rating} onChange={setRating} />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Feedback
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full border rounded-lg p-3"
              rows={4}
              placeholder="How was your experience working with this client?"
            />
          </div>

          <button
            onClick={submitHandler}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                Submitting <Loader2 className="animate-spin w-4 h-4" />
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Submit Rating
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RateClient;
