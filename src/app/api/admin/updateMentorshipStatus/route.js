import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Mentorship from "@/models/mentorshipSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function PATCH(request) {
  try {
    await dbConnect();

    // 🔐 Verify Admin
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

    // 📨 Get Data
    const { mentorshipId, status } = await request.json();

    const allowedStatuses = ["Accepted", "Rejected", "Pending", "Paused"];

    if (!mentorshipId || !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid mentorship ID or status", success: false },
        { status: 400 }
      );
    }

    // 🔎 Find mentorship record
    const mentorship = await Mentorship.findById(mentorshipId);

    if (!mentorship) {
      return NextResponse.json(
        { message: "Mentorship record not found", success: false },
        { status: 404 }
      );
    }

    // ✅ Update mentorship status
    mentorship.status = status;
    await mentorship.save();

    // 🔄 Update related user mentor flag properly
    if (status === "Accepted") {
      await User.findByIdAndUpdate(mentorship.userId, {
        mentor: true,
      });
    } else {
      // For Rejected, Pending, Paused
      await User.findByIdAndUpdate(mentorship.userId, {
        mentor: false,
      });
    }

    return NextResponse.json(
      {
        message: `Mentorship status updated to ${status}`,
        success: true,
        updatedStatus: status,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Mentorship Update Error:", error);
    return NextResponse.json(
      { message: "Something went wrong", success: false },
      { status: 500 }
    );
  }
}
