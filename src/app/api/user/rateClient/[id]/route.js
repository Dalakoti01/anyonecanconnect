import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/userModels";
import Job from "@/models/jobModels";
import Notification from "@/models/notificationSchema";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";

export const runtime = "nodejs";

export async function POST(req, { params }) {
  await dbConnect();

  try {
    // Logged-in freelancer
    const freelancerId = await getUserIdFromRequest(req);
    const freelancer = await User.findById(freelancerId);

    if (!freelancer) {
      return NextResponse.json(
        { message: "No such freelancer found", success: false },
        { status: 404 }
      );
    }

    // Job
    const jobId = params.id;
    const job = await Job.findById(jobId);

    if (!job) {
      return NextResponse.json(
        { message: "No such job found", success: false },
        { status: 404 }
      );
    }

    // ✅ CLIENT ID FROM job.owner
    const clientId = job.owner;

    const body = await req.json();
    const { rating, feedback } = body;

    if (!rating || !feedback) {
      return NextResponse.json(
        { message: "Rating and feedback are required", success: false },
        { status: 400 }
      );
    }

    // Prevent duplicate rating
    const alreadyRated = await User.findOne({
      _id: clientId,
      "yourRating.user": freelancerId,
      "yourRating.job": jobId,
    });

    if (alreadyRated) {
      return NextResponse.json(
        { message: "You have already rated this client", success: false },
        { status: 400 }
      );
    }

    // Save rating on CLIENT profile
    await User.findByIdAndUpdate(clientId, {
      $push: {
        yourRating: {
          user: freelancerId,
          job: jobId,
          rating,
          feedback,
        },
      },
    });

    // Mark job review
    job.reviewGiven.byFreelancer = true;
    await job.save();

    // Notification
    await Notification.create({
      sendersDetail: freelancerId,
      recieversDetail: clientId,
      category: "Rating",
      message: `${freelancer.fullName} has rated you`,
    });

    return NextResponse.json({
      message: "Client rated successfully",
      success: true,
    });
  } catch (error) {
    console.error("Rate client error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
