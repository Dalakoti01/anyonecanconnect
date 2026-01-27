import dbConnect from "@/lib/dbConnect";
import User from "@/models/userModels";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import validator from "validator";

export async function POST(request) {
  try {
    await dbConnect();

    const { email, otp, newPassword } = await request.json();

    // 1️⃣ Validate input
    if (!email || !otp || !newPassword) {
      return NextResponse.json(
        { message: "All fields are required", success: false },
        { status: 400 }
      );
    }

    if (!validator.isEmail(email)) {
      return NextResponse.json(
        { message: "Invalid email address", success: false },
        { status: 400 }
      );
    }

    if (otp.length !== 6) {
      return NextResponse.json(
        { message: "Invalid OTP", success: false },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters", success: false },
        { status: 400 }
      );
    }

    // 2️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // 3️⃣ Check OTP exists
    if (!user.verification?.otp) {
      return NextResponse.json(
        { message: "OTP not found or already used", success: false },
        { status: 400 }
      );
    }

    // 4️⃣ Verify OTP
    if (user.verification.otp !== otp) {
      return NextResponse.json(
        { message: "Invalid OTP", success: false },
        { status: 400 }
      );
    }

    // 5️⃣ Check OTP expiry
    if (new Date(user.verification.validity) < new Date()) {
      return NextResponse.json(
        { message: "OTP has expired", success: false },
        { status: 400 }
      );
    }

    // 6️⃣ Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 7️⃣ Update password & clear OTP
    user.password = hashedPassword;
    user.verification.otp = null;
    user.verification.validity = null;
    user.hasPassword = true;

    await user.save();

    return NextResponse.json(
      {
        message: "Password reset successfully",
        success: true,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Reset Password Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
