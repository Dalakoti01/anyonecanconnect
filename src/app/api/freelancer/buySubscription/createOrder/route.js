import Razorpay from "razorpay";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import SubscriptionRevenue from "@/models/subscriptionRevenueModel";
import userModels from "@/models/userModels";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});

export async function POST(req) {
  try {
    await dbConnect();

    const freelancerId = await getUserIdFromRequest();
    if (!freelancerId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const freelancer = await userModels.findById(freelancerId);
    if (!freelancer || freelancer.role !== "freelancer") {
      return NextResponse.json(
        { success: false, message: "Invalid freelancer" },
        { status: 403 }
      );
    }

    const { subscriptionType, billingCycle } = await req.json();

    if (!subscriptionType || !billingCycle) {
      return NextResponse.json(
        { success: false, message: "Missing subscription details" },
        { status: 400 }
      );
    }

    // 🔐 SERVER-SIDE PRICING TABLE (SECURE)
    const pricingTable = {
      Basic: { monthly: 299, halfYearly: 1499, yearly: 2499 },
      Standard: { monthly: 599, halfYearly: 2999, yearly: 4999 },
      Premium: { monthly: 999, halfYearly: 4999, yearly: 8999 },
    };

    const calculatedAmount =
      pricingTable[subscriptionType]?.[billingCycle];

    if (!calculatedAmount) {
      return NextResponse.json(
        { success: false, message: "Invalid plan selected" },
        { status: 400 }
      );
    }

    // 🛑 Prevent duplicate active subscription
    const existingActiveSubscription = await SubscriptionRevenue.findOne({
      freelancerId,
      paymentStatus: "Completed",
      subscriptionEnds: { $gt: new Date() },
    });

    if (existingActiveSubscription) {
      return NextResponse.json(
        { success: false, message: "You already have an active subscription" },
        { status: 400 }
      );
    }

    // 🔹 Create Razorpay Order
    const order = await razorpay.orders.create({
      amount: calculatedAmount * 100,
      currency: "INR",
      receipt: `sub_${Date.now()}`,
    });

    // 🔹 Save Pending Subscription
    const subscription = await SubscriptionRevenue.create({
      freelancerId,
      subscriptionType,
      billingCycle,
      amount: calculatedAmount,
      razorpay_order_id: order.id,
    });

    return NextResponse.json(
      {
        success: true,
        order,
        subscriptionId: subscription._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create subscription order error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create subscription order" },
      { status: 500 }
    );
  }
}
