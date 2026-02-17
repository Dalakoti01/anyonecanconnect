import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import HiringAssistant from "@/models/hiringAssistantSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function PATCH(request) {
  try {
    await dbConnect();

    const adminId = await getUserIdFromRequest(request);
    if (!adminId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }

    const existingAdmin = await User.findById(adminId).select("role");
    if (!existingAdmin || existingAdmin.role !== "admin") {
      return NextResponse.json(
        { message: "Forbidden", success: false },
        { status: 403 }
      );
    }

    const { hiringId, status } = await request.json();

    const allowedStatuses = ["Accepted", "Rejected", "Paused", "Pending"];

    if (!hiringId || !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid hiring ID or status", success: false },
        { status: 400 }
      );
    }

    const hiringRecord = await HiringAssistant.findById(hiringId);

    if (!hiringRecord) {
      return NextResponse.json(
        { message: "Hiring assistant record not found", success: false },
        { status: 404 }
      );
    }

    const user = await User.findById(hiringRecord.userDetails);

    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    hiringRecord.status = status;
    user.hiringAssistantStatus = status;

    await Promise.all([hiringRecord.save(), user.save()]);

    return NextResponse.json(
      {
        message: `Hiring assistant application ${status}`,
        success: true,
        updatedStatus: status,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
