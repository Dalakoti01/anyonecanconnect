"use client";

import React, { useState } from "react";
import { Dialog, DialogContent } from "../../ui/dialog";
import { IndianRupee, Loader2 } from "lucide-react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/redux/authSlice";

const OpenProposal = ({ open, setOpen, app }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);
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

  /* ---------------- Accept With 50% Advance ---------------- */
  const handleAccept = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "/api/client/acceptApplication/createOrder",
        { applicationId: app?._id },
        { withCredentials: true }
      );

      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }

      const { order } = res.data;

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error("Failed to load Razorpay");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        amount: order.amount,
        currency: "INR",
        name: "DirectConnect",
        description: "50% Advance Payment",
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              "/api/client/acceptApplication/verifyPayment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                applicationId: app?._id,
              },
              { withCredentials: true }
            );

            if (verifyRes.data.success) {
              dispatch(setUser(verifyRes.data.updatedClient));
              toast.success("Freelancer hired successfully 🎉");
              setOpen(false);
              router.push("/client/myJobs");
            } else {
              toast.error(verifyRes.data.message);
            }
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: user?.fullName,
          email: user?.email,
        },
        theme: { color: "#146fb9" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[900px] max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="border-b-2 border-slate-200 pb-4">
          <h1 className="text-xl font-bold">Proposal Details</h1>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto py-4 px-1 flex-1 space-y-6">
          {/* Cover Letter */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Cover Letter</h2>
            <div className="bg-slate-100 rounded-lg p-3">
              <p>{app?.applicant?.coverLetter}</p>
            </div>
          </div>

          {/* Approach */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Freelancer's Approach</h2>
            <div className="bg-slate-100 rounded-lg p-3">
              <p>{app?.applicant?.yourApproach}</p>
            </div>
          </div>

          {/* Proposal Info */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Proposal Details</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-100 rounded-lg p-3">
                <p className="font-bold">Bid Amount</p>
                <div className="flex items-center gap-2">
                  <IndianRupee />
                  <p>{app?.applicant?.yourBid}</p>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-3">
                <p className="font-bold">Advance (50%)</p>
                <div className="flex items-center gap-2">
                  <IndianRupee />
                  <p>
                    {Math.floor(
                      Number(app?.applicant?.yourBid || 0) / 2
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-3">
                <p className="font-bold">Delivery Time</p>
                <p>{app?.applicant?.estimatedTimeLine}</p>
              </div>

              <div className="bg-slate-100 rounded-lg p-3">
                <p className="font-bold">Availability</p>
                <p>Immediately</p>
              </div>
            </div>

            {/* Portfolio */}
            <div className="flex flex-col gap-3">
              <p className="font-bold">Portfolio Samples</p>
              <a
                className={
                  app?.applicant?.portfolio
                    ? "text-blue-600 cursor-pointer underline"
                    : "text-slate-500"
                }
                href={
                  app?.applicant?.portfolio?.startsWith("http")
                    ? app.applicant.portfolio
                    : ""
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {app?.applicant?.portfolio
                  ? "View Portfolio"
                  : "No Portfolio Submitted"}
              </a>
            </div>

            {/* Questions */}
            <div className="flex flex-col gap-3">
              <p className="font-bold">Questions For Client</p>
              <div className="bg-slate-100 rounded-lg p-3">
                <p>
                  {app?.applicant?.questionsForClient?.trim()
                    ? app.applicant.questionsForClient
                    : "No questions asked"}
                </p>
              </div>
            </div>

            {/* Payment Terms */}
            <div className="flex flex-col gap-3">
              <p className="font-bold">Payment Delivery Terms</p>
              {app?.applicant?.paymentDeliveryTerms?.length > 0 ? (
                <Badge
                  variant="outline"
                  className="text-blue-600 w-[150px] h-[30px] bg-blue-100"
                >
                  {app.applicant.paymentDeliveryTerms}
                </Badge>
              ) : (
                <p className="text-slate-500">
                  No specific payment delivery terms demanded
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-slate-200">
          {loading ? (
            <Button className="w-full bg-blue-700 text-white">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing Payment...
            </Button>
          ) : (
            <Button
              onClick={handleAccept}
              className="w-full bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
            >
              Pay 50% Advance & Accept Application
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OpenProposal;
