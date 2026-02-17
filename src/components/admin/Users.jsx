"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Filter,
  MoreHorizontal,
  Star,
  Mail,
  Ban,
} from "lucide-react";

const PRIMARY = "#0066CC";

const freelancers = [
  {
    id: 1,
    name: "Sarah Wilson",
    role: "UI Designer",
    rating: 4.9,
    status: "Available",
    email: "sarah@example.com",
    joined: "Jan 2023",
    avatar: "SW",
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "React Dev",
    rating: 5.0,
    status: "Busy",
    email: "mike@example.com",
    joined: "Feb 2023",
    avatar: "MC",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 3,
    name: "Jessica Lo",
    role: "Copywriter",
    rating: 4.8,
    status: "Available",
    email: "jess@example.com",
    joined: "Mar 2023",
    avatar: "JL",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Backend Dev",
    rating: 4.7,
    status: "Offline",
    email: "david@example.com",
    joined: "Apr 2023",
    avatar: "DK",
    color: "bg-orange-100 text-orange-600",
  },
];

const clients = [
  {
    id: 1,
    name: "TechFlow Inc",
    type: "Enterprise",
    projects: 12,
    spent: "$45k",
    status: "Active",
    email: "contact@techflow.com",
    avatar: "TF",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    name: "StartUp Lab",
    type: "Startup",
    projects: 5,
    spent: "$12k",
    status: "Active",
    email: "hello@startuplab.com",
    avatar: "SL",
    color: "bg-green-100 text-green-600",
  },
];

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState("freelancers");
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusStyle = (status) => {
    if (status === "Available" || status === "Active")
      return "bg-green-100 text-green-700";
    if (status === "Busy")
      return "bg-amber-100 text-amber-700";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100">
            <Users className="w-6 h-6" style={{ color: PRIMARY }} />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              User Management
            </h1>
            <p className="text-sm sm:text-base text-gray-500">
              Manage freelancers, clients, and platform roles.
            </p>
          </div>
        </div>

        <button
          className="px-4 py-2 rounded-xl font-medium shadow-lg cursor-pointer"
          style={{
            backgroundColor: PRIMARY,
            color: "white",
          }}
        >
          Add New User
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {["freelancers", "clients"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize cursor-pointer ${
                activeTab === tab
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <button className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activeTab === "freelancers"
          ? freelancers.map((user) => (
              <motion.div
                key={user.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${user.color}`}
                  >
                    {user.avatar}
                  </div>

                  <div className="flex gap-1">
                    <button
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Block User"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {user.name}
                  </h3>
                  <p
                    className="font-medium text-sm"
                    style={{ color: PRIMARY }}
                  >
                    {user.role}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {user.email}
                  </p>
                </div>

                <div className="flex items-center gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-1 text-amber-500 font-medium bg-amber-50 px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {user.rating}
                  </div>

                  <div
                    className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusStyle(
                      user.status
                    )}`}
                  >
                    {user.status}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-50 flex gap-2">
                  <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer">
                    Profile
                  </button>

                  <button
                    className="flex-1 py-2 rounded-xl text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: "rgba(0,102,204,0.1)",
                      color: PRIMARY,
                    }}
                  >
                    Message
                  </button>
                </div>
              </motion.div>
            ))
          : clients.map((client) => (
              <motion.div
                key={client.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${client.color}`}
                  >
                    {client.avatar}
                  </div>

                  <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {client.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {client.type}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {client.email}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="bg-gray-50 p-2 rounded-xl text-center">
                    <p className="text-xs text-gray-500">
                      Projects
                    </p>
                    <p className="font-bold text-gray-900">
                      {client.projects}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-2 rounded-xl text-center">
                    <p className="text-xs text-gray-500">
                      Spent
                    </p>
                    <p className="font-bold text-gray-900">
                      {client.spent}
                    </p>
                  </div>
                </div>

                <button
                  className="w-full py-2 rounded-xl text-sm font-medium cursor-pointer"
                  style={{
                    backgroundColor: "rgba(0,102,204,0.1)",
                    color: PRIMARY,
                  }}
                >
                  View Details
                </button>
              </motion.div>
            ))}
      </div>
    </motion.div>
  );
}
