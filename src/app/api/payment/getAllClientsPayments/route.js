import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Payment from "@/models/paymentSchema";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await dbConnect();

    const clientId = await getUserIdFromRequest(request);

    if (!clientId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 },
      );
    }

    const allPayments = await Payment.find({
      owner: clientId,
      status: { $ne: "Failed" },
    })
      .populate({
        path: "freelancer",
        select: "fullName email profile.profilePhoto",
      })
      .populate({
        path: "owner",
        select: "fullName email profile.profilePhoto",
      })
      .populate({
        path: "job",
        select: "title",
      })
      .populate({
        path: "application",
      })
      .sort({ createdAt: -1 });
    console.log("these are all the payments", allPayments);

    return NextResponse.json(
      {
        message: "Payments fetched successfully",
        success: true,
        payments: allPayments,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Error fetching payments", success: false },
      { status: 500 },
    );
  }
}
