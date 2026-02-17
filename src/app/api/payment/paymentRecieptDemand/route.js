import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import Payment from "@/models/paymentSchema";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import userSupportModel from "@/models/userSupportModel";

export async function POST(request) {
  try {
    await dbConnect();

    const userId = await getUserIdFromRequest(request);

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }

    const { paymentId } = await request.json();

    if (!paymentId) {
      return NextResponse.json(
        { message: "Payment ID is required", success: false },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      return NextResponse.json(
        { message: "Invalid Payment ID", success: false },
        { status: 400 }
      );
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // Optional but recommended security check
    const payment = await Payment.findOne({
      _id: paymentId,
      $or: [{ owner: userId }, { freelancer: userId }],
    });

    if (!payment) {
      return NextResponse.json(
        { message: "Payment not found or access denied", success: false },
        { status: 404 }
      );
    }

    await userSupportModel.create({
      userId,
      role: user.role,
      subject: "Payment Receipt Demand",
      message: `User ${user.fullName} with email ${user.email} is requesting a payment receipt for payment ID: ${paymentId}`,
      paymentId,
      priority : 'High'
    });

    return NextResponse.json(
      {
        message: "Payment receipt request submitted successfully",
        success: true,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Error creating receipt request", success: false },
      { status: 500 }
    );
  }
}
