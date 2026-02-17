"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  Briefcase,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const PRIMARY = "#0066CC";
const SECONDARY = "#00C851";

const stages = [
  {
    id: "advance",
    title: "Advance Paid",
    count: 12,
    amount: "$4,500",
    border: "rgba(0,102,204,0.2)",
    bg: "rgba(0,102,204,0.05)",
    text: PRIMARY,
    icon: DollarSign,
    iconBg: "rgba(0,102,204,0.15)",
    items: [
      { id: 1, client: "TechFlow", project: "App Redesign", amount: "$1,200" },
      { id: 2, client: "Studio X", project: "Brand Identity", amount: "$800" },
    ],
  },
  {
    id: "wip",
    title: "Work In Progress",
    count: 8,
    amount: "$12,800",
    border: "rgba(255,193,7,0.2)",
    bg: "rgba(255,193,7,0.05)",
    text: "#d97706",
    icon: Briefcase,
    iconBg: "rgba(255,193,7,0.15)",
    items: [
      { id: 3, client: "MegaCorp", project: "SEO Audit", amount: "$2,500" },
    ],
  },
  {
    id: "final",
    title: "Final Payment",
    count: 5,
    amount: "$8,200",
    border: "rgba(0,200,81,0.2)",
    bg: "rgba(0,200,81,0.05)",
    text: SECONDARY,
    icon: CheckCircle,
    iconBg: "rgba(0,200,81,0.15)",
    items: [
      { id: 5, client: "DesignLab", project: "Webflow Site", amount: "$1,800" },
    ],
  },
];

export default function PaymentPipeline({ onNavigate }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">
            Payment Pipeline
          </h2>
          <p className="text-sm text-gray-500">
            Track project payments across stages
          </p>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate("Payments")}
            className="text-sm font-medium cursor-pointer"
            style={{ color: PRIMARY }}
          >
            View All Transactions
          </button>
        )}
      </div>

      {/* Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div key={stage.id} className="relative">
              {index < stages.length - 1 && (
                <div className="hidden md:flex absolute -right-4 top-12 items-center justify-center w-8 h-8 bg-white rounded-full border border-gray-100 text-gray-400 z-10">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}

              <motion.div
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl border mb-4"
                style={{
                  backgroundColor: stage.bg,
                  borderColor: stage.border,
                  color: stage.text,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: stage.iconBg }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold">
                    {stage.count}
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-1">
                  {stage.title}
                </h3>
                <p className="text-sm opacity-80 font-medium">
                  Total: {stage.amount}
                </p>
              </motion.div>

              <div className="space-y-3">
                {stage.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-sm p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group"
                  >
                    <div>
                      <p
                        className="font-medium text-gray-900"
                        style={{ transition: "color 0.2s" }}
                      >
                        {item.client}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {item.project}
                      </p>
                    </div>
                    <span className="font-medium text-gray-700">
                      {item.amount}
                    </span>
                  </div>
                ))}

                <div className="text-center pt-2">
                  <button
                    onClick={() => onNavigate && onNavigate("Payments")}
                    className="text-xs font-medium cursor-pointer"
                    style={{ color: PRIMARY }}
                  >
                    + More
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
