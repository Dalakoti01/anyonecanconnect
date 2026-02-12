"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IndianRupee, Loader2 } from "lucide-react";
import { updateSingleApplication } from "@/redux/applicationSlice";
import { useParams } from "next/navigation";

const ApplicationEditPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedJob } = useSelector((store) => store.job);
  const { selectedApplication } = useSelector((store) => store.application);

  const canUpdate = selectedApplication?.status === "pending";


  const [loading, setLoading] = useState(false);
  const [option, setOptions] = useState(false);

  const [input, setInput] = useState({
    coverLetter: "",
    yourApproach: "",
    estimatedTimeLine: "",
    yourBid: "",
    portfolio: "",
    questionsForClient: "",
    paymentDeliveryTerms: "",
  });

  const [savedLink, setSavedLink] = useState("");

  /**
   * ✅ FIXED: applicant is an OBJECT, not array
   */
  useEffect(() => {
    if (!selectedApplication?.applicant) return;

    const applicant = selectedApplication.applicant;

    setInput({
      coverLetter: applicant.coverLetter || "",
      yourApproach: applicant.yourApproach || "",
      estimatedTimeLine: applicant.estimatedTimeLine || "",
      yourBid: applicant.yourBid || "",
      portfolio: applicant.portfolio || "",
      questionsForClient: applicant.questionsForClient || "",
      paymentDeliveryTerms: applicant.paymentDeliveryTerms || "",
    });
  }, [selectedApplication]);

  const submitHandler = async () => {
  if (!canUpdate) return;

  try {
    setLoading(true);

    const res = await axios.post(
      `/api/application/updateApplication/${id}`,
      input,
      { withCredentials: true }
    );

    if (res.data.success) {
      dispatch(updateSingleApplication(res.data.application));
      toast.success(res.data.message);
    }
  } catch (error) {
    toast.error(error?.response?.data?.message);
  } finally {
    setLoading(false);
  }
};


  const handleSaveLink = () => {
    if (input.portfolio.trim()) {
      setSavedLink(input.portfolio.trim());
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg flex flex-col gap-6">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <h1 className="font-bold text-xl">{selectedJob?.title}</h1>
          <Badge className="bg-blue-300 w-fit">2500</Badge>
        </div>

        {/* META */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b pb-5">
          {[
            ["Posted", selectedJob?.createdAt?.split("T")[0]],
            ["Duration", selectedJob?.duration],
            ["Experience Level", "2 days ago"],
            ["Location", "2 days ago"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <h1 className="font-bold">{label}</h1>
              <p className="text-sm text-slate-500">{value}</p>
            </div>
          ))}
        </div>

        {/* SKILLS */}
        <div className="flex flex-wrap gap-2 border-b pb-5">
          {selectedJob?.skills?.map((skill, i) => (
            <Badge
              key={i}
              variant="outline"
              className="bg-blue-200 text-blue-600"
            >
              {skill}
            </Badge>
          ))}
        </div>

        {/* TIPS */}
        <div className="p-4 bg-blue-200 border-l-4 border-blue-700 rounded-md flex flex-col gap-3">
          <h1 className="font-bold text-blue-700">
            Tips for a Great Proposal
          </h1>
          <p className="text-sm">
            Clients are more likely to respond when you:
          </p>
          <ul className="text-xs list-disc pl-4 space-y-1">
            <li>Highlight relevant experience and skills</li>
            <li>Include a personalized approach</li>
            <li>Set clear expectations</li>
            <li>Ask thoughtful questions</li>
          </ul>
        </div>

        {/* YOUR PROPOSAL */}
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">Your Proposal</h1>
          <p className="text-sm text-slate-600">
            Write a personalized message explaining why you&apos;re the best fit
            for this project.
          </p>
        </div>

        {/* COVER LETTER */}
        <div className="flex flex-col gap-2">
          <h1>Cover Letter</h1>
          <Textarea
            className="min-h-40 border-blue-400"
            value={input.coverLetter}
            onChange={(e) =>
              setInput({ ...input, coverLetter: e.target.value })
            }
          />
        </div>

        {/* YOUR APPROACH */}
        <div className="flex flex-col gap-2">
          <h1>Your Approach</h1>
          <Textarea
            className="min-h-40 border-blue-400"
            value={input.yourApproach}
            onChange={(e) =>
              setInput({ ...input, yourApproach: e.target.value })
            }
          />
        </div>

        {/* TIMELINE + BID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <h1>Estimated Timeline</h1>
            <Select
              value={input.estimatedTimeLine}
              onValueChange={(v) =>
                setInput({ ...input, estimatedTimeLine: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Timeline" />
              </SelectTrigger>
              <SelectContent>
                {[
                  "less than a week",
                  "1 to 2 week",
                  "2 to 3 week",
                  "3 to 4 week",
                  "1 to 3 month",
                  "3 to 6 month",
                  "more than 6 months",
                ].map((v) => (
                  <SelectItem key={v} value={v}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <h1>Your Bid</h1>
            <div className="relative w-full">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <Input
                className="pl-8 border-blue-600"
                value={input.yourBid}
                onChange={(e) =>
                  setInput({ ...input, yourBid: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* PORTFOLIO */}
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">Your Portfolio</h1>
          <Input
            value={input.portfolio}
            onChange={(e) =>
              setInput({ ...input, portfolio: e.target.value })
            }
          />
          <Button
            onClick={handleSaveLink}
            className="bg-blue-600 text-white w-fit"
          >
            Save Link
          </Button>
          {savedLink && (
            <a
              href={savedLink}
              target="_blank"
              className="text-blue-600 underline"
            >
              View Portfolio
            </a>
          )}
        </div>

        {/* ADVANCED OPTIONS */}
        <Button
          variant="outline"
          onClick={() => setOptions(!option)}
          className="w-fit"
        >
          Advanced Options
        </Button>

        {option && (
          <div className="bg-slate-100 rounded-lg p-4 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Questions for Client</h1>
              <Textarea
                value={input.questionsForClient}
                onChange={(e) =>
                  setInput({
                    ...input,
                    questionsForClient: e.target.value,
                  })
                }
                className="h-[100px]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="font-bold">Project Delivery Terms</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    label: "Fixed Price",
                    description:
                      "One payment upon completion of all deliverables",
                  },
                  {
                    label: "Milestone Payments",
                    description:
                      "Multiple payments upon completion of predefined milestones",
                  },
                  {
                    label: "Hourly Rate",
                    description:
                      "Pay based on tracked hours at an agreed hourly rate",
                  },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    onClick={() =>
                      setInput({
                        ...input,
                        paymentDeliveryTerms: opt.label,
                      })
                    }
                    className={`cursor-pointer rounded-lg border p-4 text-sm transition-all ${
                      input.paymentDeliveryTerms === opt.label
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <p className="font-medium text-center">
                      {opt.label}
                    </p>
                    <p className="text-center text-xs mt-1">
                      {opt.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBMIT */}
        {/* SUBMIT */}
<div className="flex justify-end">
  <Button
    variant="outline"
    onClick={submitHandler}
    disabled={loading || !canUpdate}
    className={`text-white ${
      loading || !canUpdate
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-blue-700 hover:bg-blue-800 cursor-pointer"
    }`}
  >
    {loading ? (
      <>
        <Loader2 className="animate-spin mr-2 h-4 w-4" />
        Please Wait
      </>
    ) : !canUpdate ? (
      "Proposal Locked"
    ) : (
      "Update Proposal"
    )}
  </Button>
</div>

      </div>
    </div>
  );
};

export default ApplicationEditPage;
