"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Search, Send, Paperclip, Smile } from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";
import useGetAllSupportTicket from "@/hooks/admin/useGetAllSupportTicket";
import { useSelector, useDispatch } from "react-redux";
import { setAllSupportTicket } from "@/redux/adminSlice";
import axios from "axios";
import toast from "react-hot-toast";

const PRIMARY = "#0066CC";

export default function SupportPage() {
  useGetAllSupportTicket();

  const dispatch = useDispatch();
  const { allSupportTicket } = useSelector((store) => store.admin);

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ===============================
     FILTERED TICKETS
  ================================ */
  const filteredTickets = useMemo(() => {
    if (!allSupportTicket) return [];
    return allSupportTicket.filter((ticket) =>
      ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [allSupportTicket, searchTerm]);

  /* ===============================
     PRIORITY STYLE
  ================================ */
  const getPriorityStyle = (priority) => {
    if (priority === "High") return "bg-red-100 text-red-600";
    return "bg-green-100 text-green-600";
  };

  /* ===============================
     FORMAT TIME
  ================================ */
  const formatTimeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  /* ===============================
     RESOLVE TICKET
  ================================ */
  const handleResolveTicket = async () => {
    if (!selectedTicket) return;

    try {
      setLoading(true);

      const res = await axios.patch(
        "/api/admin/solveSupportTicket",
        { supportTicketId: selectedTicket._id }, // ✅ send object
        { withCredentials: true },
      );

      if (res.data.success) {
        toast.success(res.data.message);

        const updatedTickets = allSupportTicket.map((ticket) =>
          ticket._id === selectedTicket._id
            ? { ...ticket, status: "Resolved" }
            : ticket,
        );

        dispatch(setAllSupportTicket(updatedTickets));
        setSelectedTicket({ ...selectedTicket, status: "Resolved" });
        setConfirmDialog(false);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error("Failed to resolve ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= CONFIRM DIALOG ================= */}
      {confirmDialog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[350px] shadow-xl">
            <h3 className="font-bold text-lg mb-3 text-gray-900">
              Are you sure?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Do you want to mark this support ticket as resolved?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDialog(false)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                No
              </button>

              <button
                onClick={handleResolveTicket}
                disabled={loading}
                className="px-4 py-2 rounded-lg text-white cursor-pointer"
                style={{ backgroundColor: PRIMARY }}
              >
                {loading ? "Processing..." : "Yes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN PAGE ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 md:p-8 max-w-[1600px] mx-auto h-[calc(100vh-4rem)] flex flex-col"
      >
        <PageHeader
          title="Support Center"
          description="Manage user queries and support tickets."
          icon={MessageSquare}
        />

        <div className="flex-1 flex gap-6 overflow-hidden bg-white rounded-3xl shadow-sm border border-gray-100">
          {/* ================= LEFT PANEL ================= */}
          <div className="w-full md:w-1/3 border-r border-gray-100 flex flex-col">
            <div className="p-4 border-b border-gray-100">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tickets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm border-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredTickets?.length === 0 && (
                <div className="p-6 text-center text-gray-400 text-sm">
                  No Support Tickets Found
                </div>
              )}

              {filteredTickets?.map((ticket) => (
                <div
                  key={ticket._id}
                  onClick={() => setSelectedTicket(ticket)}
                  className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedTicket?._id === ticket._id ? "bg-blue-50/50" : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-sm text-gray-800">
                      {ticket.role?.toUpperCase()}
                    </h3>

                    <span className="text-xs text-gray-400">
                      {formatTimeAgo(ticket.createdAt)}
                    </span>
                  </div>

                  <p className="font-medium text-sm text-gray-900 mb-1">
                    {ticket.subject}
                  </p>

                  <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                    {ticket.message}
                  </p>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getPriorityStyle(
                        ticket.priority,
                      )}`}
                    >
                      {ticket.priority}
                    </span>

                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {ticket.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="hidden md:flex flex-1 flex-col">
            {!selectedTicket ? (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                Select a ticket to view details
              </div>
            ) : (
              <>
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {selectedTicket.subject}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Role: {selectedTicket.role}
                    </p>
                  </div>

                  {selectedTicket.status !== "Resolved" && (
                    <button
                      onClick={() => setConfirmDialog(true)}
                      className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-gray-50/30">
                  <div className="flex gap-4">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mt-1"
                      style={{ backgroundColor: PRIMARY }}
                    >
                      {selectedTicket.role?.charAt(0).toUpperCase()}
                    </div>

                    <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 max-w-lg">
                      <p className="text-gray-800 text-sm leading-relaxed">
                        {selectedTicket.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(
                          selectedTicket.createdAt,
                        ).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Input UI */}
                <div className="p-4 border-t border-gray-100 bg-white">
                  <div className="flex items-end gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-200 cursor-pointer">
                      <Paperclip className="w-5 h-5" />
                    </button>

                    <textarea
                      placeholder="Type your reply..."
                      className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-2 text-sm"
                      rows={1}
                    />

                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-200 cursor-pointer">
                      <Smile className="w-5 h-5" />
                    </button>

                    <button
                      className="p-2 text-white rounded-xl cursor-pointer"
                      style={{ backgroundColor: PRIMARY }}
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
