import Razorpay from "razorpay";
import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Application from "@/models/applicationModel";
import User from "@/models/userModels";
import { NextResponse } from "next/server";
import Payment from "@/models/paymentSchema";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});

export async function POST(req) {
  try {
    await dbConnect();

    const clientId = await getUserIdFromRequest(req);
    if (!clientId)
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );

    const { applicationId } = await req.json();

    const application = await Application.findById(applicationId).populate("job");
    if (!application)
      return NextResponse.json(
        { success: false, message: "Application not found" },
        { status: 404 }
      );

    const totalAmount = Number(application?.applicant?.yourBid) || 0;
    const advanceAmount = Math.floor(totalAmount / 2);

    // Prevent duplicate advance
    const existingPayment = await Payment.findOne({
      application: applicationId,
      paymentType: "Advance",
      status: "Half",
    });

    if (existingPayment) {
      return NextResponse.json(
        { success: false, message: "Advance already paid" },
        { status: 400 }
      );
    }

    const order = await razorpay.orders.create({
      amount: advanceAmount * 100,
      currency: "INR",
      receipt: `adv_${Date.now()}`,
    });

    return NextResponse.json(
      {
        success: true,
        order,
        advanceAmount,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to create order" },
      { status: 500 }
    );
  }
}
