import crypto from "crypto";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import SubscriptionRevenue from "@/models/subscriptionRevenueModel";
import userModels from "@/models/userModels";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";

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

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Payment details missing" },
        { status: 400 }
      );
    }

    // 🔐 Signature verification
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Invalid payment signature" },
        { status: 400 }
      );
    }

    const subscription = await SubscriptionRevenue.findOne({
      razorpay_order_id,
      freelancerId,
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, message: "Subscription not found" },
        { status: 404 }
      );
    }

    // 🛑 Prevent double processing
    if (subscription.paymentStatus === "Completed") {
      return NextResponse.json(
        { success: true, message: "Subscription already activated" },
        { status: 200 }
      );
    }

    // 🕒 Calculate subscription dates
    const start = new Date();
    const end = new Date(start);

    if (subscription.billingCycle === "monthly") {
      end.setMonth(end.getMonth() + 1);
    }

    if (subscription.billingCycle === "halfYearly") {
      end.setMonth(end.getMonth() + 6);
    }

    if (subscription.billingCycle === "yearly") {
      end.setFullYear(end.getFullYear() + 1);
    }

    // ✅ Update SubscriptionRevenue document
    subscription.razorpay_payment_id = razorpay_payment_id;
    subscription.razorpay_signature = razorpay_signature;
    subscription.paymentStatus = "Completed";
    subscription.subscriptionStart = start;
    subscription.subscriptionEnds = end;

    await subscription.save();

    // ✅ Update User Model (NEW UPDATE ADDED)
    await userModels.findByIdAndUpdate(freelancerId, {
      freelancerApplicable: true,
      subscribed: true,
      subscriptionEnds: end,
    });

    return NextResponse.json(
      { success: true, message: "Subscription activated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Verify subscription payment error:", error);
    return NextResponse.json(
      { success: false, message: "Payment verification failed" },
      { status: 500 }
    );
  }
}
