"use client";

import { motion } from "framer-motion";
import { Calendar, TrendingUp, Users, Clock } from "lucide-react";
import { useSelector } from "react-redux";

export default function WelcomeBanner() {
  const { adminDashboard } = useSelector((store) => store.admin);
  const { user } = useSelector((store) => store.auth);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (!adminDashboard || !user) {
    return (
      <div className="w-full rounded-3xl p-8 bg-[#0066CC] text-white">
        Loading dashboard...
      </div>
    );
  }

  const formatCurrency = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  // Dynamic banner message
  const dynamicMessage =
    adminDashboard.pendingPayments > 0
      ? `You have ${adminDashboard.pendingPayments} pending payments that need attention.`
      : adminDashboard.unverifiedUsers > 0
      ? `${adminDashboard.unverifiedUsers} users are waiting for verification.`
      : "Everything looks great! No urgent actions required.";

  const quickStats = [
    {
      icon: Users,
      value: adminDashboard.newSignUp || 0,
      label: "New Users (7d)",
    },
    {
      icon: Clock,
      value: adminDashboard.pendingPayments || 0,
      label: "Pending Payments",
    },
    {
      icon: TrendingUp,
      value: formatCurrency(adminDashboard.totalRevenue || 0),
      label: "Total Revenue",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full rounded-3xl p-6 sm:p-8 text-white shadow-lg"
      style={{ backgroundColor: "#0066CC" }}
    >
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-blue-100 mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">{today}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            Welcome back, {user.fullName} 👋
          </h1>

          <p className="text-blue-100 max-w-xl text-sm sm:text-base">
            {dynamicMessage}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 w-full lg:w-auto">
          {quickStats.map((item, index) => (
            <div
              key={index}
              className="flex-1 min-w-[140px] bg-white/20 rounded-2xl p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{item.value}</p>
                <p className="text-xs text-blue-100">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
