"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Check,
  X,
  MapPin,
  Clock,
  FileText,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";
import useGetAllHiringAssistant from "@/hooks/admin/useGetAllHiringAssistant";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { setAllHiringAssistant } from "@/redux/adminSlice";
import { useState } from "react";

export default function HiringPage() {
  useGetAllHiringAssistant();

  const { allHiringAssistant } = useSelector((store) => store.admin);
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

  // ✅ FINAL API CALL AFTER CONFIRM
  const handleStatusUpdate = async () => {
    if (!confirmAction) return;

    try {
      setLoading(true);

      const res = await axios.patch(
        "/api/admin/updateHiringAssistantStatus",
        {
          hiringId: confirmAction.hiringId,
          status: confirmAction.newStatus,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        const updatedList = allHiringAssistant.map((app) =>
          app._id === confirmAction.hiringId
            ? { ...app, status: res.data.updatedStatus }
            : app
        );

        dispatch(setAllHiringAssistant(updatedList));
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

  if (!allHiringAssistant) {
    return <div className="py-10 text-gray-500">Loading applications...</div>;
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
      >
        <PageHeader
          title="Hiring Assistant Applications"
          description="Review and approve freelancers applying to be Hiring Assistants."
          icon={Briefcase}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {allHiringAssistant.map((app) => (
            <div
              key={app._id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6"
            >
              <img
                src={
                  app?.userDetails?.profile?.profilePhoto ||
                  "https://i.pravatar.cc/150"
                }
                alt={app?.userDetails?.fullName}
                className="w-20 h-20 rounded-2xl object-cover"
              />

              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {app?.userDetails?.fullName}
                    </h3>
                    <p className="text-primary font-medium">
                      {app.yourSpecialization}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusBadge(
                      app.status
                    )}`}
                  >
                    {app.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {app?.userDetails?.profile?.professionalTitle ||
                      "N/A"}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {new Date(app.createdAt).toLocaleString()}
                  </span>

                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {app.yearsOfExperience}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {app.skills?.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl text-sm hover:bg-gray-100 cursor-pointer">
                    <FileText className="w-4 h-4" />
                    View
                  </button>

                  <div className="flex-1" />

                  {app.status === "Pending" && (
                    <>
                      <button
                        onClick={() =>
                          setConfirmAction({
                            hiringId: app._id,
                            newStatus: "Rejected",
                            name: app?.userDetails?.fullName,
                          })
                        }
                        className="p-2 text-red-600 hover:bg-red-50 rounded-xl cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>

                      <button
                        onClick={() =>
                          setConfirmAction({
                            hiringId: app._id,
                            newStatus: "Accepted",
                            name: app?.userDetails?.fullName,
                          })
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm hover:bg-green-600 flex items-center gap-2 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        Approve
                      </button>
                    </>
                  )}

                  {app.status === "Accepted" && (
                    <button
                      onClick={() =>
                        setConfirmAction({
                          hiringId: app._id,
                          newStatus: "Paused",
                          name: app?.userDetails?.fullName,
                        })
                      }
                      className="px-4 py-2 border rounded-xl text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      Pause
                    </button>
                  )}

                  {app.status === "Paused" && (
                    <button
                      onClick={() =>
                        setConfirmAction({
                          hiringId: app._id,
                          newStatus: "Accepted",
                          name: app?.userDetails?.fullName,
                        })
                      }
                      className="px-4 py-2 bg-green-500 text-white rounded-xl text-sm hover:bg-green-600 cursor-pointer"
                    >
                      Resume
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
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
              <strong>{confirmAction.newStatus}</strong>{" "}
              application of{" "}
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
