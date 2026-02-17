import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Payment from "@/models/paymentSchema";
import SubscriptionRevenue from "@/models/subscriptionRevenueModel";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await dbConnect();

    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }

    const existingAdmin = await User.findById(userId).select("role");
    if (!existingAdmin || existingAdmin.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 403 }
      );
    }

    const now = Date.now();
    const last7Days = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const last30Days = new Date(now - 30 * 24 * 60 * 60 * 1000);

    const [
      totalUsers,
      newSignUp,
      activeFreelancers,
      revenueData,
      refundedData,
      pendingData,
      totalSubscriptions,
      unverifiedUsers,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: last7Days } }),
      User.countDocuments({
        role: "freelancer",
        lastLogin: { $gte: last30Days },
      }),

      // ✅ Only completed revenue counted as real revenue
      Payment.aggregate([
        { $match: { status: "Completed" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),

      Payment.aggregate([
        { $match: { status: "Refunded" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),

      Payment.aggregate([
        { $match: { status: "Pending" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),

      SubscriptionRevenue.countDocuments({ paymentStatus: "Completed" }),

      User.countDocuments({ verified: false }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Admin dashboard data fetched successfully",
        adminDashboard: {
          totalUsers,
          newSignUp,
          activeFreelancers,
          totalRevenue: revenueData[0]?.total || 0,
          refundedRevenue: refundedData[0]?.total || 0,
          pendingPayments: pendingData[0]?.total || 0,
          totalSubscriptions,
          unverifiedUsers,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Admin Dashboard Error:", error);
    return NextResponse.json(
      { message: "Error fetching admin dashboard data", success: false },
      { status: 500 }
    );
  }
}
