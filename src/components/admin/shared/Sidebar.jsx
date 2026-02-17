"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  GraduationCap,
  CreditCard,
  DollarSign,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Settings,
  FileText,
  ShieldCheck,
  List,
  LogOut,
  Lock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/authSlice";
import toast from "react-hot-toast";

export default function Sidebar({ collapsed, setCollapsed }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch()

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const PRIMARY = "#0066CC";
  const PRIMARY_LIGHT_BG = "rgba(0, 102, 204, 0.1)";

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Hiring", icon: Briefcase, path: "/admin/hiring" },
    { name: "Mentors", icon: GraduationCap, path: "/admin/mentors" },
    { name: "Jobs", icon: List, path: "/admin/jobs" },
    { name: "Applications", icon: FileText, path: "/admin/applications" },
    { name: "Verified Queries", icon: ShieldCheck, path: "/admin/verified-queries" },
    { name: "Subscriptions", icon: CreditCard, path: "/admin/subscriptions" },
    { name: "Payments", icon: DollarSign, path: "/admin/payments" },
    { name: "Support", icon: MessageCircle, path: "/admin/support" },
  ];

  const handleLogout = async() => {
    try {
      const res = await axios.post("/api/user/logout",{},{withCredentials: true});
      if(res.data.success){
        dispatch(setUser(null))
        toast.success("Logged out successfully")
        router.push("/")
      } else{
        toast.error("Failed to log out")
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("An error occurred while logging out");
    }
    
  };

  return (
    <>
      {/* Sidebar */}
      <motion.div
        className={`h-screen bg-white border-r border-gray-100 flex flex-col shadow-lg z-20 fixed left-0 top-0 ${
          collapsed ? "w-[72px]" : "w-[260px]"
        }`}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-gray-50">
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg"
              style={{ backgroundColor: PRIMARY }}
            >
              <span className="text-white font-bold text-lg">M</span>
            </div>

            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-bold text-xl text-gray-900 whitespace-nowrap"
                >
                  MarketPlace
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.path ||
              (item.path !== "/admin" && pathname.startsWith(item.path));

            return (
              <button
                key={item.name}
                onClick={() => router.push(item.path)}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative cursor-pointer"
                style={
                  isActive
                    ? {
                        backgroundColor: PRIMARY_LIGHT_BG,
                        color: PRIMARY,
                      }
                    : undefined
                }
              >
                <Icon
                  className="w-6 h-6 transition-transform group-hover:scale-110"
                  strokeWidth={isActive ? 2.5 : 2}
                  color={isActive ? PRIMARY : undefined}
                />

                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="font-medium whitespace-nowrap"
                      style={{ color: isActive ? PRIMARY : undefined }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                {collapsed && (
                  <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
                    {item.name}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="p-3 border-t border-gray-50 space-y-1">
          {/* Settings */}
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <Settings className="w-6 h-6" />
            {!collapsed && (
              <>
                <span className="font-medium flex-1 text-left">
                  Settings
                </span>
                {settingsOpen ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </>
            )}
          </button>

          <AnimatePresence>
            {settingsOpen && !collapsed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden pl-4 space-y-1"
              >
                <button
                  onClick={() => router.push("/admin/change-password")}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  Change Password
                </button>

                <button
                  onClick={() => setShowLogoutDialog(true)}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="w-6 h-6" />
            ) : (
              <ChevronLeft className="w-6 h-6" />
            )}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </motion.div>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setShowLogoutDialog(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-sm relative z-10"
            >
              <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                <LogOut className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-center mb-2">
                Log Out?
              </h3>

              <p className="text-gray-500 text-center mb-6 text-sm">
                Are you sure you want to log out?
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutDialog(false)}
                  className="flex-1 py-2.5 bg-gray-100 rounded-xl hover:bg-gray-200 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  onClick={handleLogout}
                  className="flex-1 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 cursor-pointer"
                >
                  Yes, Logout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
