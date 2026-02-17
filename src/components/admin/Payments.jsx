"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  Search,
  Filter,
} from "lucide-react";
import PageHeader from "@/components/admin/shared/PageHeader";
import useGetAllPaymentTransaction from "@/hooks/admin/useGetAllPaymentTransaction";

const PRIMARY = "#0066CC";

const transactions = [
  {
    id: 1,
    type: "Client Payment",
    user: "TechFlow Inc",
    amount: "+$2,500.00",
    status: "Completed",
    date: "Today, 10:42 AM",
    method: "Stripe",
  },
  {
    id: 2,
    type: "Freelancer Payout",
    user: "Sarah Wilson",
    amount: "-$1,200.00",
    status: "Processing",
    date: "Today, 09:15 AM",
    method: "PayPal",
  },
  {
    id: 3,
    type: "Client Payment",
    user: "StartUp Lab",
    amount: "+$800.00",
    status: "Completed",
    date: "Yesterday",
    method: "Credit Card",
  },
  {
    id: 4,
    type: "Freelancer Payout",
    user: "Mike Chen",
    amount: "-$450.00",
    status: "Completed",
    date: "Yesterday",
    method: "Bank Transfer",
  },
  {
    id: 5,
    type: "Client Payment",
    user: "Design Co",
    amount: "+$3,200.00",
    status: "Pending",
    date: "Oct 24, 2023",
    method: "Stripe",
  },
  {
    id: 6,
    type: "Subscription",
    user: "David Kim",
    amount: "+$29.00",
    status: "Completed",
    date: "Oct 23, 2023",
    method: "Card",
  },
];

export default function PaymentsPage() {
  useGetAllPaymentTransaction()
  const getStatusStyle = (status) => {
    if (status === "Completed")
      return "bg-green-100 text-green-700";
    if (status === "Processing")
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
        title="Payments & Transactions"
        description="Monitor client payments, freelancer payouts, and platform revenue."
        icon={DollarSign}
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors cursor-pointer">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        }
      />

      {/* TOP GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* CLIENT PAYMENTS */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Client Payments
            </h2>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold">
              Inflow
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">
                Advance Payments
              </p>
              <p className="text-2xl font-bold text-gray-900">
                $45,200
              </p>
              <p className="text-green-600 text-xs font-medium mt-1">
                +12% this month
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">
                Final Settlements
              </p>
              <p className="text-2xl font-bold text-gray-900">
                $32,800
              </p>
              <p className="text-green-600 text-xs font-medium mt-1">
                +8% this month
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <ArrowDownLeft className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    Advance: Web Redesign
                  </p>
                  <p className="text-sm text-gray-500">
                    From: TechFlow Inc
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">
                  $2,500.00
                </p>
                <p className="text-xs text-green-600 font-medium">
                  Paid
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FREELANCER PAYOUTS */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Freelancer Payouts
            </h2>
            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-sm font-bold">
              Outflow
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">
                Pending Payouts
              </p>
              <p className="text-2xl font-bold text-gray-900">
                $12,450
              </p>
              <p className="text-amber-600 text-xs font-medium mt-1">
                15 transactions
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">
                Completed
              </p>
              <p className="text-2xl font-bold text-gray-900">
                $89,200
              </p>
              <p className="text-gray-500 text-xs font-medium mt-1">
                Last 30 days
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    Payout: Sarah Wilson
                  </p>
                  <p className="text-sm text-gray-500">
                    Ref: #PY-8832
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">
                  $1,200.00
                </p>
                <p className="text-xs text-amber-600 font-medium">
                  Processing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT TRANSACTIONS TABLE */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-lg text-gray-900">
            Recent Transactions
          </h3>

          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 bg-gray-50 rounded-xl text-sm border-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <button className="p-2 bg-gray-50 rounded-xl text-gray-600 hover:bg-gray-100 cursor-pointer">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-left text-sm text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Transaction</th>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Method</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">
                  Amount
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {transactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {tx.type}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {tx.user}
                  </td>

                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {tx.date}
                  </td>

                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {tx.method}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-bold ${getStatusStyle(
                        tx.status
                      )}`}
                    >
                      {tx.status}
                    </span>
                  </td>

                  <td
                    className={`px-6 py-4 text-right font-bold ${
                      tx.amount.startsWith("+")
                        ? "text-green-600"
                        : "text-gray-900"
                    }`}
                  >
                    {tx.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
