import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import VerifiedFreelancer from "@/models/verifiedFreelancersModels";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await dbConnect();

    // 1️⃣ Authenticate user
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }

    // 2️⃣ Authorize role (client only)
    const existingClient = await User.findById(userId).select("role");
    if (!existingClient || existingClient.role !== "client") {
      return NextResponse.json(
        {
          message: "Forbidden: Only clients can access this resource",
          success: false,
        },
        { status: 403 }
      );
    }

    // 3️⃣ Parse request body
    const {
      title,
      description,
      skills,
      category,
      applicationDeadline, // from frontend
      jobType,
      salary,              // from frontend
      budgetType,
    } = await request.json();

    // 4️⃣ Basic validation (important for API safety)
    if (
      !title ||
      !description ||
      !skills?.length ||
      !category ||
      !applicationDeadline ||
      !jobType ||
      !salary ||
      !budgetType
    ) {
      return NextResponse.json(
        { message: "All fields are required", success: false },
        { status: 400 }
      );
    }

    // 5️⃣ Create verified freelancer request
    const verifiedRequest = await VerifiedFreelancer.create({
      clientId: userId,
      title,
      description,
      skills,
      category,
      deadline: new Date(applicationDeadline), // mapping
      jobType,
      budget: Number(salary),                  // mapping
      budgetType,
      status: "open",
    });

    // 6️⃣ Success response
    return NextResponse.json(
      {
        message: "Verified freelancer request submitted successfully",
        success: true,
        data: verifiedRequest,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Verified Freelancer POST Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
