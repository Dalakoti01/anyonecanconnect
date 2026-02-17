"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  DollarSign,
  Clock,
  Search,
  Filter,
  Ban,
  Trash2,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";

const PRIMARY = "#0066CC";

const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    client: "TechFlow Inc",
    budget: "$5k - $8k",
    type: "Fixed Price",
    posted: "2h ago",
    proposals: 12,
    status: "Active",
    skills: ["React", "TypeScript", "Tailwind"],
  },
  {
    id: 2,
    title: "Logo Design for Startup",
    client: "StartUp Lab",
    budget: "$500",
    type: "Fixed Price",
    posted: "5h ago",
    proposals: 45,
    status: "Active",
    skills: ["Logo Design", "Illustrator"],
  },
  {
    id: 3,
    title: "SEO Optimization Expert",
    client: "Growth Co",
    budget: "$50/hr",
    type: "Hourly",
    posted: "1d ago",
    proposals: 8,
    status: "Reviewing",
    skills: ["SEO", "Marketing"],
  },
  {
    id: 4,
    title: "Mobile App Development",
    client: "Global Corp",
    budget: "$15k",
    type: "Fixed Price",
    posted: "2d ago",
    proposals: 24,
    status: "Active",
    skills: ["React Native", "iOS", "Android"],
  },
  {
    id: 5,
    title: "Content Writer for Blog",
    client: "Media House",
    budget: "$30/hr",
    type: "Hourly",
    posted: "3d ago",
    proposals: 56,
    status: "Closed",
    skills: ["Writing", "SEO"],
  },
];

export default function JobsPage() {
  const getStatusStyle = (status) => {
    if (status === "Active")
      return "bg-green-100 text-green-700";
    if (status === "Reviewing")
      return "bg-amber-100 text-amber-700";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 md:p-8 max-w-[1600px] mx-auto pb-20"
    >
      <PageHeader
        title="Job Listings"
        description="Manage posted jobs, review content, and moderate listings."
        icon={Briefcase}
      />

      {/* FILTER BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium cursor-pointer">
            All Jobs
          </button>
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-medium cursor-pointer">
            Active
          </button>
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-medium cursor-pointer">
            Under Review
          </button>
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-medium cursor-pointer">
            Reported
          </button>
        </div>

        {/* Search + Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <button className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* JOB LIST */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
          >
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              {/* LEFT SIDE */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3
                    className="text-lg font-bold transition-colors cursor-pointer"
                    style={{
                      color: "#111827",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = PRIMARY)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#111827")
                    }
                  >
                    {job.title}
                  </h3>

                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider ${getStatusStyle(
                      job.status
                    )}`}
                  >
                    {job.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="font-medium text-gray-900">
                    {job.client}
                  </span>

                  <span className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {job.budget} • {job.type}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Posted {job.posted}
                  </span>

                  <span>{job.proposals} Proposals</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg font-medium border border-gray-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer">
                  View Details
                </button>

                <button
                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="Block Job"
                >
                  <Ban className="w-5 h-5" />
                </button>

                <button
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
