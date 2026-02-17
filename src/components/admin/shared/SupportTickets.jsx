"use client";

import { motion } from "framer-motion";
import { MessageSquare, Clock, MoreVertical } from "lucide-react";

const tickets = [
  {
    id: 1,
    user: "Alice Freeman",
    avatar: "https://i.pravatar.cc/150?u=8",
    message:
      "I'm having trouble withdrawing my funds to PayPal. The button seems disabled.",
    time: "10m ago",
    priority: "High",
    status: "Open",
  },
  {
    id: 2,
    user: "Bob Wilson",
    avatar: "https://i.pravatar.cc/150?u=9",
    message: "Can I change my username? I made a typo during registration.",
    time: "45m ago",
    priority: "Low",
    status: "Open",
  },
];

export default function SupportTickets({ onNavigate }) {
  const getPriorityColor = (priority) => {
    if (priority === "High")
      return "bg-red-100 text-red-600";
    if (priority === "Medium")
      return "bg-amber-100 text-amber-600";
    return "bg-green-100 text-green-600";
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: "rgba(0,102,204,0.1)", color: "#0066CC" }}
          >
            <MessageSquare className="w-5 h-5" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">
            Support Tickets
          </h2>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate("Support")}
            className="text-sm font-medium cursor-pointer"
            style={{ color: "#0066CC" }}
          >
            View All
          </button>
        )}
      </div>

      <div className="space-y-4">
        {tickets.map((ticket, index) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 cursor-pointer"
          >
            <img
              src={ticket.avatar}
              alt={ticket.user}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-gray-900 text-sm">
                  {ticket.user}
                </h3>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {ticket.time}
                </span>
              </div>

              <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                {ticket.message}
              </p>

              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {ticket.priority}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500 font-medium">
                  {ticket.status}
                </span>
              </div>
            </div>

            <button className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-gray-600 transition-all self-center cursor-pointer">
              <MoreVertical className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
