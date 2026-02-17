"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoreHorizontal, Star, Mail, Eye } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { setAllPlatformUsers } from "@/redux/adminSlice";

const PRIMARY = "#0066CC";

export default function UserManagement({ onNavigate }) {
  const { allPlatformUsers } = useSelector((store) => store.admin);
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("freelancers");
  const [openMenu, setOpenMenu] = useState(null);
  const [confirmUser, setConfirmUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Split users by role
  const freelancers = useMemo(() => {
    return allPlatformUsers?.filter((u) => u.role === "freelancer") || [];
  }, [allPlatformUsers]);

  const clients = useMemo(() => {
    return allPlatformUsers?.filter((u) => u.role === "client") || [];
  }, [allPlatformUsers]);

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatus = (user) => {
    if (user.isBlocked) return "Blocked";
    if (!user.verified) return "Unverified";
    return "Active";
  };

  const getStatusStyle = (status) => {
    if (status === "Active") return "bg-green-100 text-green-700";
    if (status === "Blocked") return "bg-red-100 text-red-700";
    if (status === "Unverified") return "bg-amber-100 text-amber-700";
    return "bg-gray-100 text-gray-600";
  };

  const currentUsers =
    activeTab === "freelancers" ? freelancers : clients;

  // ✅ BLOCK / UNBLOCK FUNCTION (NEW LOGIC ADDED)
  const handleBlockUnblock = async () => {
    if (!confirmUser) return;

    try {
      setLoading(true);

      const action = confirmUser.isBlocked ? "unblock" : "block";

      const res = await axios.patch(
        "/api/admin/blockUnblockUser",
        {
          userId: confirmUser._id,
          action,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        // 🔥 Update Redux array properly
        const updatedUsers = allPlatformUsers.map((user) =>
          user._id === confirmUser._id
            ? { ...user, isBlocked: res.data.updatedStatus }
            : user
        );

        dispatch(setAllPlatformUsers(updatedUsers));
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
      setConfirmUser(null);
    }
  };

  if (!allPlatformUsers) {
    return <div className="py-10 text-gray-500">Loading users...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          User Management
        </h2>

        <div className="flex items-center gap-4">
          {/* Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-xl relative">
            {["freelancers", "clients"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2 rounded-lg text-sm font-medium transition-colors z-10 capitalize ${
                  activeTab === tab
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="userTab"
                    className="absolute inset-0 bg-white rounded-lg shadow-sm"
                    transition={{
                      type: "spring",
                      bounce: 0.2,
                      duration: 0.6,
                    }}
                  />
                )}
                <span className="relative z-10">
                  {tab} (
                  {tab === "freelancers"
                    ? freelancers.length
                    : clients.length}
                  )
                </span>
              </button>
            ))}
          </div>

          {onNavigate && (
            <button
              onClick={() => onNavigate("Users")}
              className="text-sm font-medium cursor-pointer"
              style={{ color: PRIMARY }}
            >
              View All
            </button>
          )}
        </div>
      </div>

      {/* Cards */}
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentUsers.slice(0, 6).map((user) => {
              const status = getStatus(user);

              return (
                <motion.div
                  key={user._id}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  {/* Top Section */}
                  <div className="flex justify-between items-start mb-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-blue-100 text-blue-600 text-lg font-bold">
                      {user?.profile?.profilePhoto ? (
                        <img
                          src={user.profile.profilePhoto}
                          alt={user.fullName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        getInitials(user.fullName)
                      )}
                    </div>

                    {/* 3 Dot Menu */}
                    <div className="relative">
                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === user._id
                              ? null
                              : user._id
                          )
                        }
                        className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>

                      {openMenu === user._id && (
                        <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                            View Profile
                          </button>

                          <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">
                            Send Message
                          </button>

                          <button
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-red-50 ${
                              user.isBlocked
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                            onClick={() => {
                              setOpenMenu(null);
                              setConfirmUser(user);
                            }}
                          >
                            {user.isBlocked
                              ? "Unblock User"
                              : "Block User"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="mb-4">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {user.fullName}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {user.profile?.professionalTitle ||
                        user.role}
                    </p>
                  </div>

                  {/* Rating + Status */}
                  <div className="flex items-center gap-4 mb-6 text-sm">
                    <div className="flex items-center gap-1 text-amber-500 font-medium">
                      <Star className="w-4 h-4 fill-current" />
                      {user.overallRating || "N/A"}
                    </div>

                    <div
                      className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusStyle(
                        status
                      )}`}
                    >
                      {status}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-gray-50">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      Profile
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: "rgba(0,102,204,0.1)",
                        color: PRIMARY,
                      }}
                    >
                      <Mail className="w-4 h-4" />
                      Message
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Confirmation Modal */}
      {confirmUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl"
          >
            <h3 className="text-lg font-bold mb-2">
              {confirmUser.isBlocked
                ? "Unblock User"
                : "Block User"}
            </h3>

            <p className="text-gray-600 text-sm mb-6">
              Are you sure you want to{" "}
              {confirmUser.isBlocked
                ? "unblock"
                : "block"}{" "}
              <strong>{confirmUser.fullName}</strong>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmUser(null)}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={handleBlockUnblock}
                disabled={loading}
                className={`px-4 py-2 rounded-lg text-white cursor-pointer ${
                  confirmUser.isBlocked
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {loading
                  ? "Please wait..."
                  : `Yes, ${
                      confirmUser.isBlocked
                        ? "Unblock"
                        : "Block"
                    }`}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
