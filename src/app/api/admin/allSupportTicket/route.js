import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import userSupportModel from "@/models/userSupportModel";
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

    const allSupportTicket = await userSupportModel
  .find()
  .populate({
    path: "userId", 
    select: "fullName role"
  })
  .sort({ createdAt: -1 });

  return NextResponse.json({message : "All The Support Ticket Fetched Successfully",success : true,allSupportTicket},{status : 200})



  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 },
    );
  }
}
