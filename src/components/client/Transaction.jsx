"use client";

import React, { useState } from "react";
import { ArrowUp, Dot, File } from "lucide-react";
import useGetAllClientsPayments from "@/hooks/useGetAllClientsPayments";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedPayment } from "@/redux/paymentSlice";
import DialogPaymentReciept from "./Dialog/DialogPaymentReciept";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const Transaction = () => {
  const dispatch = useDispatch();
  useGetAllClientsPayments();
  const { allPayments } = useSelector((store) => store.payment);
  const [openDialog, setOpenDialog] = useState(false);

  let totalAmount = 0;
  let advanceTransaction = 0;
  let finalTransaction = 0;

  allPayments?.forEach((payment) => {
    totalAmount += payment?.amount;
    if (payment?.status === "Half") {
      advanceTransaction += payment?.amount;
    } else {
      finalTransaction += payment?.amount;
    }
  });

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-600 bg-green-100";
      case "Half":
        return "text-yellow-600 bg-yellow-100";
      case "Refunded":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="w-full pb-10 min-h-screen bg-[#F5F5F5]">
      {/* Title */}
      <div className="flex justify-center mt-7">
        <div className="w-full max-w-7xl">
          <h1 className="font-bold text-2xl">Transaction History</h1>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center">
        <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
          {/* Total */}
          <StatCard title="Total Transactions" value={allPayments?.length} color="blue" />

          {/* Pending */}
          <StatCard
            title="Pending Amount"
            value={formatCurrency(totalAmount - advanceTransaction)}
            color="pink"
          />

          {/* Completed */}
          <StatCard
            title="Completed Amount"
            value={formatCurrency(finalTransaction)}
            color="green"
          />

          {/* Expenditure */}
          <StatCard
            title="Total Expenditure"
            value={formatCurrency(totalAmount)}
            color="red"
          />
        </div>
      </div>

      {/* Table */}
      <div className="flex justify-center mt-10 px-2">
        <div className="w-full max-w-7xl bg-white shadow-xl rounded-xl overflow-hidden">

          {/* Header */}
          <div className="hidden sm:grid grid-cols-8 bg-slate-100 text-slate-600 text-sm font-semibold p-4">
            <span>ID</span>
            <span>Freelancer</span>
            <span>Service</span>
            <span>Type</span>
            <span>Date</span>
            <span>Amount</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          {/* Body */}
          {allPayments?.map((payment) => (
            <div
              key={payment?._id}
              className="grid grid-cols-1 sm:grid-cols-8 gap-4 p-4 border-b hover:bg-slate-50 text-sm"
            >
              {/* ID */}
              <span className="truncate font-medium text-slate-600">
                {payment?._id.slice(-6).toUpperCase()}
              </span>

              {/* Freelancer */}
              <div className="flex items-center gap-3">
                <img
                  src={
                    payment?.freelancer?.profile?.profilePhoto ||
                    DEFAULT_AVATAR
                  }
                  alt="freelancer"
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div className="flex flex-col">
                  <span className="font-medium">
                    {payment?.freelancer?.fullName}
                  </span>
                  <span className="text-xs text-slate-500">
                    {payment?.freelancer?.email}
                  </span>
                </div>
              </div>

              {/* Service */}
              <span className="capitalize">{payment?.job?.title}</span>

              {/* Payment Type */}
              <span className="text-xs px-2 py-1 w-fit bg-slate-200 rounded-full">
                {payment?.paymentType}
              </span>

              {/* Date */}
              <span>
                {new Date(payment?.createdAt).toLocaleDateString()}
              </span>

              {/* Amount */}
              <span className="font-semibold">
                {formatCurrency(payment?.amount)}
              </span>

              {/* Status */}
              <span
                className={`flex items-center gap-1 text-xs px-2 py-1 w-fit rounded-full ${getStatusStyle(
                  payment?.status
                )}`}
              >
                <Dot size={14} />
                {payment?.status}
              </span>

              {/* Action */}
              <File
                onClick={() => {
                  setOpenDialog(true);
                  dispatch(setSelectedPayment(payment));
                }}
                className="cursor-pointer text-slate-600 hover:text-black"
                size={20}
              />
            </div>
          ))}
        </div>
      </div>

      <DialogPaymentReciept open={openDialog} setOpen={setOpenDialog} />
    </div>
  );
};

/* Reusable Stat Card */
const StatCard = ({ title, value, color }) => (
  <div
    className={`shadow-xl border-b-4 border-${color}-600 rounded-xl bg-white p-5 flex flex-col gap-3`}
  >
    <h2 className="text-slate-500 text-sm">{title}</h2>
    <h1 className="font-bold text-xl">{value}</h1>
    <div className={`bg-${color}-100 text-${color}-600 p-2 w-fit rounded-2xl flex items-center gap-2`}>
      <ArrowUp size={16} />
      <span className="text-xs">0% from last month</span>
    </div>
  </div>
);

export default Transaction;
