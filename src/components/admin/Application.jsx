"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";

const applications = [
  {
    id: 1,
    job: "Senior React Developer",
    freelancer: "Sarah Wilson",
    bid: "$5,500",
    cover:
      "I have 5 years of experience with React and can start immediately...",
    match: "98%",
  },
  {
    id: 2,
    job: "Logo Design",
    freelancer: "Mike Chen",
    bid: "$450",
    cover:
      "Check out my portfolio attached. I specialize in minimal logos.",
    match: "85%",
  },
];

export default function ApplicationsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
    >
      <PageHeader
        title="Job Applications"
        description="Monitor recent proposals across the platform."
        icon={FileText}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-gray-900 line-clamp-1">
                  {app.job}
                </h3>
                <p className="text-sm text-primary font-medium">
                  {app.freelancer}
                </p>
              </div>

              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-bold">
                {app.match}
              </span>
            </div>

            <div className="flex justify-between items-center text-sm text-gray-500 mb-4 bg-gray-50 p-3 rounded-xl">
              <span>Bid:</span>
              <span className="font-bold text-gray-900">
                {app.bid}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-6 line-clamp-3 flex-1 italic">
              "{app.cover}"
            </p>

            <button className="w-full py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer">
              View Proposal
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
