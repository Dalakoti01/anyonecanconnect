"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Mail,
  Calendar,
  Briefcase,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";

const queries = [
  {
    id: 1,
    client: "Enterprise Corp",
    title: "Need Full Stack Team",
    deadline: "Oct 30",
    budget: "$50k - $80k",
    skills: ["React", "Node", "Security"],
  },
];

export default function VerifiedQueriesPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto pb-20"
    >
      <PageHeader
        title="Verified Queries"
        description="Exclusive client job requests."
        icon={ShieldCheck}
      />

      <div className="space-y-6">
        {queries.map((query) => (
          <div
            key={query.id}
            className="bg-white p-6 rounded-2xl border"
          >
            <h3 className="text-xl font-bold">
              {query.title}
            </h3>

            <p className="text-primary font-medium mb-4">
              {query.client}
            </p>

            <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {query.deadline}
              </span>

              <span className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                {query.budget}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {query.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark cursor-pointer flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Client
              </button>

              <button className="px-4 py-2 border rounded-xl hover:bg-gray-50 cursor-pointer">
                Find Matches
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
