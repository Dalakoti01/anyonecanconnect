"use client";

import { motion } from "framer-motion";
import {
  Users,
  UserPlus,
  Briefcase,
  DollarSign,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useSelector } from "react-redux";

export default function StatCards() {
  const { adminDashboard } = useSelector((store) => store.admin);

  if (!adminDashboard) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading dashboard data...
      </div>
    );
  }

  // ✅ Currency formatter (INR)
  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const stats = [
    {
      label: "Total Users",
      value: adminDashboard.totalUsers || 0,
      icon: Users,
      color: "#0066CC",
    },
    {
      label: "New Signups (7d)",
      value: adminDashboard.newSignUp || 0,
      icon: UserPlus,
      color: "#0066CC",
    },
    {
      label: "Active Freelancers (30d)",
      value: adminDashboard.activeFreelancers || 0,
      icon: Briefcase,
      color: "#0066CC",
    },
    {
      label: "Total Revenue",
      value: formatCurrency(adminDashboard.totalRevenue || 0),
      icon: DollarSign,
      color: "#00C851",
    },
    {
      label: "Refunded Revenue",
      value: formatCurrency(adminDashboard.refundedRevenue || 0),
      icon: TrendingUp,
      color: "#00C851",
    },
    {
      label: "Pending Payments",
      value: formatCurrency(adminDashboard.pendingPayments || 0),
      icon: Clock,
      color: "#00C851",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl p-6 text-white shadow-lg"
          style={{ backgroundColor: stat.color }}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium mb-1 text-white/80">
                {stat.label}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                {stat.value}
              </h3>
            </div>

            <div className="p-3 bg-white/20 rounded-xl">
              <stat.icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
