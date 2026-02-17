"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 2000 },
  { name: "Apr", value: 2780 },
  { name: "May", value: 1890 },
  { name: "Jun", value: 2390 },
  { name: "Jul", value: 3490 },
  { name: "Aug", value: 4200 },
  { name: "Sep", value: 3800 },
  { name: "Oct", value: 5100 },
  { name: "Nov", value: 4600 },
  { name: "Dec", value: 6200 },
];

function CustomTooltip({ active, payload, label }) {
  if (active && payload?.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100">
        <p className="text-gray-500 text-sm mb-1">{label}</p>
        <p
          className="font-bold text-xl"
          style={{ color: "#0066CC" }}
        >
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
}

export default function RevenueChart() {
  const [focusBar, setFocusBar] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 sm:p-6 rounded-3xl shadow-lg border border-gray-100 h-[350px] sm:h-[400px] flex flex-col"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">
            Revenue Overview
          </h2>
          <p className="text-sm text-gray-500">
            Monthly revenue performance
          </p>
        </div>

        <button className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gray-50 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 cursor-pointer">
          2023
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              radius={[6, 6, 6, 6]}
              onMouseEnter={(_, index) => setFocusBar(index)}
              onMouseLeave={() => setFocusBar(null)}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={focusBar === index ? "#0066CC" : "#66A3FF"}
                  opacity={
                    focusBar !== null && focusBar !== index ? 0.6 : 1
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
