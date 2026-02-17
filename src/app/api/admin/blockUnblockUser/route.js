import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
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

    // 📨 Get Request Data
    const { userId, action } = await request.json();

    if (!userId || !["block", "unblock"].includes(action)) {
      return NextResponse.json(
        { message: "Invalid request data", success: false },
        { status: 400 }
      );
    }

    // 🔎 Find User
    const userToUpdate = await User.findById(userId);

    if (!userToUpdate) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // ❌ Prevent blocking admin
    if (userToUpdate.role === "admin") {
      return NextResponse.json(
        { message: "Cannot block an admin", success: false },
        { status: 403 }
      );
    }

    // 🚦 Prevent redundant operations
    if (action === "block" && userToUpdate.isBlocked) {
      return NextResponse.json(
        { message: "User is already blocked", success: false },
        { status: 400 }
      );
    }

    if (action === "unblock" && !userToUpdate.isBlocked) {
      return NextResponse.json(
        { message: "User is already unblocked", success: false },
        { status: 400 }
      );
    }

    // ✅ Perform Action
    userToUpdate.isBlocked = action === "block";
    await userToUpdate.save();

    return NextResponse.json(
      {
        message:
          action === "block"
            ? "User blocked successfully"
            : "User unblocked successfully",
        success: true,
        updatedStatus: userToUpdate.isBlocked,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Block/Unblock Error:", error);
    return NextResponse.json(
      { message: "Something went wrong", success: false },
      { status: 500 }
    );
  }
}
