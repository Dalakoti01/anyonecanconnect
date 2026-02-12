import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Mentorship from "@/models/mentorshipSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req) {
  await dbConnect();

  try {
    const userId = await getUserIdFromRequest(req);
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "No such user found", success: false },
        { status: 404 }
      );
    }

    const body = await req.json();

    const requiredFields = [
      "fullName",
      "email",
      "currentProfession",
      "experience",
      "areaOfExpertise",
      "professionalBio",
      "linkedin",
      "availability",
      "mentoringType",
      "reason",
    ];

    for (const field of requiredFields) {
      if (
        !body[field] ||
        (Array.isArray(body[field]) && body[field].length === 0)
      ) {
        return NextResponse.json(
          {
            message: `Missing or invalid field: ${field}`,
            success: false,
          },
          { status: 400 }
        );
      }
    }

    if (body.freeSession === undefined) {
      return NextResponse.json(
        {
          message: "Free session preference is required",
          success: false,
        },
        { status: 400 }
      );
    }

    const mentorship = await Mentorship.create({
      userId,
      ...body,
    });

    return NextResponse.json(
      {
        message: "Successfully applied for mentorship",
        success: true,
        mentorship,
      },
      { status: 201 }
    );
  } catch (error) {
    /* -------- HANDLE MONGOOSE VALIDATION ERRORS -------- */
    if (error.name === "ValidationError") {
      const firstError =
        Object.values(error.errors)?.[0]?.message ||
        "Validation failed";

      return NextResponse.json(
        {
          message: firstError,
          success: false,
        },
        { status: 400 }
      );
    }

    console.error("Error in applyAsMentor:", error);

    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
