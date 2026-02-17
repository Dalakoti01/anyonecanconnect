"use client";

import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "Free", value: 400, color: "#E5E7EB" },
  { name: "Basic", value: 300, color: "#4DA3FF" },
  { name: "Pro", value: 300, color: "#0066CC" },
  { name: "Enterprise", value: 200, color: "#003D80" },
];

function CustomTooltip({ active, payload }) {
  if (active && payload?.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: payload[0].payload.color }}
          />
          <span className="text-gray-600 font-medium">
            {payload[0].name}
          </span>
          <span className="font-bold text-gray-900">
            {payload[0].value}
          </span>
        </div>
      </div>
    );
  }
  return null;
}

export default function SubscriptionStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 sm:p-6 rounded-3xl shadow-lg border border-gray-100 h-[350px] sm:h-[400px] flex flex-col"
    >
      <div className="mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">
          Subscriptions
        </h2>
        <p className="text-sm text-gray-500">
          User distribution by plan
        </p>
      </div>

      <div className="flex-1 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl sm:text-3xl font-bold text-gray-900">
            1.2k
          </span>
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
            Total
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-600">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
