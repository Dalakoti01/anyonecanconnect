import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/userModels";

export const runtime = "nodejs";

export async function POST(request) {
  await dbConnect();

  try {
    const body = await request.json();
    let { identifier, password, role } = body;

    console.log(identifier,password,role)

    if (!role) role = "freelancer";

    if (!identifier || !password) {
      return NextResponse.json(
        { message: "Email/Username or password is missing", success: false },
        { status: 400 },
      );
    }


    // Determine whether identifier is email or username
    const searchQuery = validator.isEmail(identifier)
      ? { email: identifier }
      : { username: identifier };

    const existingUser = await User.findOne(searchQuery);
    if (!existingUser) {
      return NextResponse.json(
        { message: "Incorrect Email or Password", success: false },
        { status: 400 },
      );
    }

    if (existingUser.role !== role) {
      return NextResponse.json(
        { message: "Unauthorized access for this role", success: false },
        { status: 403 },
      );
    }

    if (!existingUser.verified) {
      return NextResponse.json(
        {
          message: "Please verify your email before logging in.",
          success: false,
        },
        { status: 403 },
      );
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: "Incorrect Email or Password", success: false },
        { status: 400 },
      );
    }

    /* ===========================
       ⭐ CALCULATE OVERALL RATING
    ============================ */
    let overallRating = "Not Given";

    if (
      Array.isArray(existingUser.yourRating) &&
      existingUser.yourRating.length > 0
    ) {
      const total = existingUser.yourRating.reduce(
        (sum, r) => sum + (r.rating || 0),
        0,
      );
      const avg = total / existingUser.yourRating.length;
      overallRating = avg.toFixed(1); // string, e.g. "4.3"
    }
    existingUser.lastLogin = new Date(); // ⭐ update last login

    if (existingUser.overallRating !== overallRating) {
      existingUser.overallRating = overallRating;
    }

    await existingUser.save(); // single save for both updates
    /* ===========================
       JWT TOKEN
    ============================ */
    const tokenData = {
      userId: existingUser._id,
      role: existingUser.role,
    };

    const token = jwt.sign(tokenData, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    /* ===========================
       USER RESPONSE OBJECT
    ============================ */
    const user = {
      _id: existingUser._id,
      fullName: existingUser.fullName,
      email: existingUser.email,
      role: existingUser.role,
      username: existingUser.username,
      activeJob: existingUser.activeJobs,
      proposalsSent: existingUser.proposalsSent,
      profilePhoto: existingUser.profile?.profilePhoto,
      bio: existingUser.profile?.bio,
      languages: existingUser.profile?.languages,
      professionalTitle: existingUser.profile?.professionalTitle,
      resume: existingUser.skillProfile?.resume,
      resumeOriginalName: existingUser.skillProfile?.resumeOriginalName,
      category: existingUser.skillProfile?.category,
      subCategory: existingUser.skillProfile?.subCategory,
      hiringAssistantStatus: existingUser?.hiringAssistantStatus,
      projectCompleted: existingUser?.projectCompleted,
      subscribed: existingUser?.subscribed,
      rank: existingUser?.rank,
      yourRating: existingUser?.yourRating,
      overallRating: overallRating, // ✅ ADDED
      proposalsAccepted: existingUser?.proposalsAccepted,
      connectedFreelancers: existingUser?.connectedFreelancers,
      verified: existingUser?.verified,
      mentor: existingUser?.mentor,
      money: existingUser?.money,
      profileCompletion: existingUser?.profileCompletion,
    };

    // Set auth cookie
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });

    return NextResponse.json(
      {
        message: `Welcome Back ${user.fullName}`,
        user,
        success: true,
        token,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Login error:", error);
    return NextResponse.json(
      {
        message: "An error occurred in the login logic",
        success: false,
      },
      { status: 500 },
    );
  }
}
