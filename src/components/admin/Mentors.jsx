"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Clock,
  Award,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";
import useGetAllMentors from "@/hooks/admin/useGetAllMentors";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { setAllMentors } from "@/redux/adminSlice";
import { useState } from "react";

export default function MentorsPage() {
  useGetAllMentors();

  const { allMentors } = useSelector((store) => store.admin);
  const dispatch = useDispatch();

  const [confirmAction, setConfirmAction] = useState(null);
  const [loading, setLoading] = useState(false);

  const getStatusBadge = (status) => {
    if (status === "Accepted")
      return "bg-green-100 text-green-700";
    if (status === "Rejected")
      return "bg-red-100 text-red-700";
    if (status === "Paused")
      return "bg-gray-200 text-gray-700";
    return "bg-amber-100 text-amber-700";
  };

  // ✅ FINAL API CALL (ONLY AFTER CONFIRM YES)
  const handleStatusUpdate = async () => {
    if (!confirmAction) return;

    try {
      setLoading(true);

      const res = await axios.patch(
        "/api/admin/updateMentorshipStatus",
        {
          mentorshipId: confirmAction.mentorId,
          status: confirmAction.newStatus,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        const updatedMentors = allMentors.map((mentor) =>
          mentor._id === confirmAction.mentorId
            ? { ...mentor, status: res.data.updatedStatus }
            : mentor
        );

        dispatch(setAllMentors(updatedMentors));
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
      setConfirmAction(null);
    }
  };

  if (!allMentors) {
    return <div className="py-10 text-gray-500">Loading mentors...</div>;
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
      >
        <PageHeader
          title="Mentor Applications"
          description="Review professionals applying to become mentors."
          icon={GraduationCap}
        />

        <div className="space-y-6">
          {allMentors.map((mentor) => (
            <div
              key={mentor._id}
              className="bg-white p-6 rounded-2xl shadow-sm border"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <img
                  src={
                    mentor?.userId?.profile?.profilePhoto ||
                    "https://i.pravatar.cc/150"
                  }
                  alt={mentor.fullName}
                  className="w-24 h-24 rounded-2xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {mentor.fullName}
                  </h3>

                  <p className="text-primary font-medium mb-4">
                    {mentor.currentProfession}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {mentor.availability}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(mentor.createdAt).toLocaleString()}
                    </span>

                    <span className="flex items-center gap-1">
                      <Award className="w-4 h-4" />
                      {mentor.experience}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">
                    {mentor.professionalBio}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {mentor.areaOfExpertise?.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* STATUS + ACTION SECTION */}
                  <div className="flex gap-3 items-center">
                    {mentor.status === "Pending" && (
                      <>
                        <button
                          onClick={() =>
                            setConfirmAction({
                              mentorId: mentor._id,
                              newStatus: "Rejected",
                              name: mentor.fullName,
                            })
                          }
                          className="px-4 py-2 border rounded-xl hover:bg-gray-50 cursor-pointer"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() =>
                            setConfirmAction({
                              mentorId: mentor._id,
                              newStatus: "Accepted",
                              name: mentor.fullName,
                            })
                          }
                          className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark cursor-pointer"
                        >
                          Approve
                        </button>
                      </>
                    )}

                    {mentor.status === "Accepted" && (
                      <>
                        <span
                          className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusBadge(
                            mentor.status
                          )}`}
                        >
                          Accepted
                        </span>

                        <button
                          onClick={() =>
                            setConfirmAction({
                              mentorId: mentor._id,
                              newStatus: "Paused",
                              name: mentor.fullName,
                            })
                          }
                          className="px-4 py-2 border rounded-xl hover:bg-gray-50 cursor-pointer"
                        >
                          Pause
                        </button>
                      </>
                    )}

                    {mentor.status === "Rejected" && (
                      <span
                        className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusBadge(
                          mentor.status
                        )}`}
                      >
                        Rejected
                      </span>
                    )}

                    {mentor.status === "Paused" && (
                      <>
                        <span
                          className={`px-4 py-2 rounded-xl text-sm font-medium ${getStatusBadge(
                            mentor.status
                          )}`}
                        >
                          Paused
                        </span>

                        <button
                          onClick={() =>
                            setConfirmAction({
                              mentorId: mentor._id,
                              newStatus: "Accepted",
                              name: mentor.fullName,
                            })
                          }
                          className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark cursor-pointer"
                        >
                          Resume
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {allMentors.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No mentor applications found.
            </div>
          )}
        </div>
      </motion.div>

      {/* ✅ CONFIRMATION MODAL */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl"
          >
            <h3 className="text-lg font-bold mb-2">
              Confirm Action
            </h3>

            <p className="text-gray-600 text-sm mb-6">
              Are you sure you want to{" "}
              <strong>
                {confirmAction.newStatus}
              </strong>{" "}
              mentor{" "}
              <strong>{confirmAction.name}</strong>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer"
              >
                No
              </button>

              <button
                onClick={handleStatusUpdate}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark cursor-pointer"
              >
                {loading ? "Please wait..." : "Yes"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
