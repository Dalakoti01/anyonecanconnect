"use client";

import { motion } from "framer-motion";
import { CreditCard, Users, TrendingUp } from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";

export default function SubscriptionsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
    >
      <PageHeader
        title="Subscription Plans"
        description="Manage pricing tiers and subscriber analytics."
        icon={CreditCard}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border">
          <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold">$128,450</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border">
          <Users className="w-6 h-6 text-blue-600 mb-2" />
          <p className="text-gray-500 text-sm">Active Subscribers</p>
          <p className="text-2xl font-bold">1,550</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border">
          <CreditCard className="w-6 h-6 text-purple-600 mb-2" />
          <p className="text-gray-500 text-sm">Churn Rate</p>
          <p className="text-2xl font-bold">2.4%</p>
        </div>
      </div>
    </motion.div>
  );
}
