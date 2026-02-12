"use client";

import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { IndianRupee, SquareCheck, User } from "lucide-react";
import RatingStars from "../shared/RatingStars";
import useGetAllFreelancersApplication from "@/hooks/useGetAllFreelancersApplication";
import useGetAllFreelancersProposals from "@/hooks/useGetAllFreelancersProposals";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedJob } from "@/redux/jobSlice";
import { setSelectedApplication } from "@/redux/applicationSlice";
import { useRouter } from "next/navigation";

const Proposals = () => {
  const { user } = useSelector((store) => store.auth);
  const { allApplications = [], allProposals = [] } = useSelector(
    (store) => store.application
  );

  useGetAllFreelancersApplication();
  useGetAllFreelancersProposals();

  console.log("structure", allProposals);

  const [input, setInput] = useState("myApplications");
  const [applicationStatus, setApplicationStatus] = useState("all");

  const router = useRouter();
  const dispatch = useDispatch();

  const filteredApplications = allApplications?.filter((application) => {
    return (
      applicationStatus === "all" || application?.status === applicationStatus
    );
  });

  let userRating = 0;
  user?.yourRating?.forEach((r) => (userRating += r?.rating));
  userRating = userRating / (user?.yourRating?.length || 1);

  const getStatusBadgeClasses = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700 border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-600 border-gray-300";
    }
  };

  return (
    <div className="w-full pt-5 min-h-screen bg-[#fcfcfc] px-4">
      <div className="w-full max-w-7xl mx-auto mt-5 grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-6">
        {/* LEFT CONTENT */}
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-bold">Proposals</h1>

          {/* TABS */}
          <div className="flex gap-3 border-b-2 pb-5">
            {["myApplications", "clientProposals"].map((tab) => (
              <h1
                key={tab}
                onClick={() => setInput(tab)}
                className={`cursor-pointer ${
                  input === tab
                    ? "text-blue-600 font-bold border-b-2 border-blue-700"
                    : ""
                }`}
              >
                {tab === "myApplications"
                  ? "My Applications"
                  : "Client Proposals"}
              </h1>
            ))}
          </div>

          {/* FILTER + COUNT */}
          <div className="flex justify-between">
            <p className="text-sm text-slate-500">
              Show{" "}
              {input === "myApplications"
                ? allApplications?.length
                : allProposals?.length}{" "}
              {input === "myApplications" ? "Applications" : "Proposals"}
            </p>

            {input === "myApplications" && (
              <Select
                value={applicationStatus}
                onValueChange={setApplicationStatus}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Applications" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="accepted">Shortlisted</SelectItem>
                  <SelectItem value="pending">Under Review</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* MY APPLICATIONS */}
          {input === "myApplications" &&
            filteredApplications?.map((application) => (
              <div
                key={application?._id}
                className="bg-white rounded-lg border-l-4 border-blue-700 p-5 flex flex-col gap-3"
              >
                <div className="flex justify-between">
                  <h1 className="font-bold text-xl">
                    {application?.job?.title}
                  </h1>
                  <Badge
                    className={`capitalize border ${getStatusBadgeClasses(
                      application?.status
                    )}`}
                  >
                    {application?.status}
                  </Badge>
                </div>

                <p>{application?.job?.description}</p>

                <div className="flex justify-between">
                  <p className="flex gap-1 items-center">
                    <IndianRupee size={16} />
                    {application?.job?.salary}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="bg-blue-700 cursor-pointer text-white"
                    onClick={() => {
                      dispatch(setSelectedJob(application?.job));
                      dispatch(setSelectedApplication(application));
                      router.push(
                        `/freelancer/application/${application?._id}`
                      );
                    }}
                  >
                    View Application
                  </Button>

                  <Button
                    className="cursor-pointer"
                    onClick={() => router.push("/user/message")}
                    variant="outline"
                  >
                    Send Message
                  </Button>
                </div>
              </div>
            ))}

          {/* CLIENT PROPOSALS */}
          {input === "clientProposals" &&
            allProposals?.map((job) => (
              <div
                key={job?._id}
                className="bg-white rounded-lg border-l-4 border-purple-700 p-5 flex flex-col gap-3"
              >
                <div className="flex justify-between">
                  <h1 className="font-bold text-xl">{job?.title}</h1>
                  <Badge className="capitalize border bg-purple-100 text-purple-700 border-purple-300">
                    {job?.status}
                  </Badge>
                </div>

                <p>{job?.description}</p>

                <div className="flex justify-between">
                  <p className="flex gap-1 items-center">
                    <IndianRupee size={16} />
                    {job?.salary}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="bg-purple-700 cursor-pointer text-white"
                    onClick={() => {
                      dispatch(setSelectedJob(job));
                      router.push(`/freelancer/job/${job?._id}`);
                    }}
                  >
                    View Job
                  </Button>

                  <Button
                    className="cursor-pointer"
                    onClick={() => router.push("/user/message")}
                    variant="outline"
                  >
                    Send Message
                  </Button>
                </div>
              </div>
            ))}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="w-full lg:w-full flex flex-col gap-7">
          <div className="bg-white rounded-lg py-5 px-10 flex flex-col gap-4">
            <h1 className="font-bold">Your Profile Overview</h1>

            <div className="flex justify-between text-center">
              <div className="bg-gray-200 p-2 rounded-lg">
                <h1 className="text-2xl font-bold text-blue-600">
                  {user?.proposalsSent?.length || 0}
                </h1>
                <p className="text-xs">Proposals Sent</p>
              </div>

              <div className="bg-gray-200 p-2 rounded-lg">
                <h1 className="text-2xl font-bold text-blue-600">
                  {user?.activeJobs?.length || 0}
                </h1>
                <p className="text-xs">Active Projects</p>
              </div>
            </div>

            <div className="flex text-sm justify-between">
              <h1>Profile Completion</h1>
              <p>{user?.profileCompletion}%</p>
            </div>

            <div className="flex text-sm justify-between">
              <h1>Your Rating</h1>
              <p>{userRating.toFixed(1)}</p>
            </div>

            <RatingStars rating={userRating} />

            <Button
              onClick={() => router.push("/user/editProfile")}
              variant="outline"
              className="bg-blue-700 cursor-pointer text-white w-full"
            >
              View Full Profile
            </Button>
          </div>

          <div className="bg-white rounded-lg p-5 text-sm flex flex-col gap-3">
            <h1>Quick Actions</h1>

            <div className="flex items-center gap-4 cursor-pointer">
              <User />
              <h1
                onClick={() => router.push("/user/editProfile")}
                className="hover:text-blue-600"
              >
                Update Profile
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <SquareCheck />
              <h1
                onClick={() => router.push("/user/editProfile")}
                className="hover:text-blue-600 cursor-pointer"
              >
                Add New Skill & Certifications
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proposals;
