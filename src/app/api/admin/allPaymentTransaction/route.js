import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Payment from "@/models/paymentSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await dbConnect();
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { message: "UserId Not Found", success: false },
        { status: 404 },
      );
    }

    const existingAdmin = await User.findById(userId).select("role");
    if (!existingAdmin || existingAdmin.role !== "admin") {
      return NextResponse.json(
        { message: "Forbidden", success: false },
        { status: 403 },
      );
    }

    const allPaymentTransaction = await Payment.find()
      .populate({ path: "owner", select: "fullName email" })
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        message: "All The Payments Fetched successfully",
        success: true,
        allPaymentTransaction: allPaymentTransaction || [],
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 },
    );
  }
}
