import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import SubscriptionRevenue from "@/models/subscriptionRevenueModel";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await dbConnect();

    // ✅ Correct usage
    const freelancerId = await getUserIdFromRequest();
    if (!freelancerId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // ✅ Only fetch ACTIVE subscription
    const subscriptionDetails = await SubscriptionRevenue.findOne({
      freelancerId,
      paymentStatus: "Completed",
      subscriptionEnds: { $gt: new Date() }, // not expired
    }).sort({ createdAt: -1 }).select("billingCycle amount currency paymentStatus subscriptionStart subscriptionEnds"); 


    return NextResponse.json(
      {
        success: true,
        subscription: subscriptionDetails || null,
        message : "Subscription details fetched successfully"
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Fetch subscription error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch subscription details" },
      { status: 500 }
    );
  }
}
