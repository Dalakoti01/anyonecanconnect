import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Job from "@/models/jobModels";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await dbConnect();

    const freelancerId = await getUserIdFromRequest(request);

    if (!freelancerId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch only jobs where:
    // status === "specific"
    // freelancerAccepted === freelancerId
    const jobs = await Job.find({
      freelancerAccepted: freelancerId,
      status: "specific",
    })
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        count: jobs.length,
        jobs,
      },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}
