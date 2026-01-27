import dbConnect from "@/lib/dbConnect";
import User from "@/models/userModels";
import { NextResponse } from "next/server";
import validator from "validator";
import { sendVerificationCode } from "../user/signup/route";
// 👆 reuse SAME nodemailer function (no duplication)

export async function POST(request) {
  try {
    await dbConnect();

    const { email } = await request.json();

    // 1️⃣ Validate email
    if (!email) {
      return NextResponse.json(
        { message: "Email is required", success: false },
        { status: 400 }
      );
    }

    if (!validator.isEmail(email)) {
      return NextResponse.json(
        { message: "Invalid Email Address", success: false },
        { status: 400 }
      );
    }

    // 2️⃣ Check user existence
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // 3️⃣ Generate 6-digit OTP (same logic as register)
    const generateOTP = () => {
      return Math.floor(100000 + Math.random() * 900000).toString();
    };

    const otp = generateOTP();

    // 4️⃣ Save OTP & validity
    user.verification = {
      otp,
      validity: new Date(Date.now() + 10 * 60 * 1000), // ⏱ 10 mins for forgot password
    };

    await user.save();

    // 5️⃣ Send OTP email (same nodemailer function)
    await sendVerificationCode(email, otp);

    console.log("Forgot password OTP sent");

    return NextResponse.json(
      {
        message: "OTP sent successfully to your email",
        success: true,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
