"use client";

import { motion } from "framer-motion";


import WelcomeBanner from "./shared/WelcomeBanner";
import StatCards from "./shared/StatCards";
import RevenueChart from "./shared/RevenueChart";
import UserManagement from "./shared/UserManagement";
import ApprovalCards from "./shared/ApprovalCards";
import SupportTickets from "./shared/SupportTickets";
import PaymentPipeline from "./shared/PaymentPipeline";
import SubscriptionStats from "./shared/SubscriptionStats";
import useGetAllUsers from "@/hooks/admin/useGetAllUsers";
import useGetAdminDashboard from "@/hooks/admin/useGetAdminDashboard";

export default function Dashboard() {
  useGetAllUsers()
  useGetAdminDashboard()
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const handleNavigate = (page) => {
    // You can replace this with next/navigation router push
    console.log("Navigate to:", page);
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto space-y-8 pb-20"
    >
      <motion.div variants={item}>
        <WelcomeBanner />
      </motion.div>

      <motion.div variants={item}>
        <StatCards />
      </motion.div>

      {/* Revenue + Subscription */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <motion.div variants={item} className="lg:col-span-2">
          <RevenueChart />
        </motion.div>
        <motion.div variants={item} className="lg:col-span-1">
          <SubscriptionStats />
        </motion.div>
      </div>

      <motion.div variants={item}>
        <UserManagement onNavigate={handleNavigate} />
      </motion.div>

      <motion.div variants={item}>
        <ApprovalCards />
      </motion.div>

      {/* Payment + Support */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <motion.div variants={item} className="lg:col-span-2">
          <PaymentPipeline onNavigate={handleNavigate} />
        </motion.div>
        <motion.div variants={item} className="lg:col-span-1">
          <SupportTickets onNavigate={handleNavigate} />
        </motion.div>
      </div>
    </motion.div>
  );
}
