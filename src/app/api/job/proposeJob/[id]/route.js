import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Conversation from "@/models/conversationSchema";
import Job from "@/models/jobModels";
import Message from "@/models/messageSchema";
import Notification from "@/models/notificationSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req, { params }) {
  try {
    await dbConnect();

    const userId = await getUserIdFromRequest(req);
    const user = await User.findById(userId);
    const otherUserId = params.id;

    if (!user) {
      return NextResponse.json(
        { message: "No such user exist", success: false },
        { status: 404 }
      );
    }

    const body = await req.json();
    const { title, description, delivarables, salary, duration, budgetType } =
      body;

    if (
      !title ||
      !description ||
      !delivarables ||
      !salary ||
      !duration ||
      !budgetType
    ) {
      return NextResponse.json(
        { message: "Something is Missing", success: false },
        { status: 400 }
      );
    }

    // 🔍 Identify freelancer correctly
    let freelancerId;
    if (user.role === "client") {
      freelancerId = otherUserId;
    } else {
      freelancerId = userId;
    }

    const freelancer = await User.findById(freelancerId);

    if (!freelancer) {
      return NextResponse.json(
        { message: "Freelancer not found", success: false },
        { status: 404 }
      );
    }

    // 🔐 FREELANCER FREE JOB LIMIT CHECK
    if (!freelancer.freelancerApplicable) {
      return NextResponse.json(
        {
          message:
            "Free job limit exceeded. Freelancer is no longer eligible for free jobs.",
          success: false,
        },
        { status: 403 }
      );
    }

    // ➕ Increment freeJobsGiven
    freelancer.freeJobsGiven += 1;

    // ❌ Disable eligibility after 2 free jobs
    if (freelancer.freeJobsGiven >= 2) {
      freelancer.freelancerApplicable = false;
    }

    await freelancer.save();

    // ⏱ Deadline calculation
    const deadline = new Date(
      Date.now() + parseInt(duration) * 7 * 24 * 60 * 60 * 1000
    );

    const job = await Job.create({
      title,
      description,
      delivarables,
      salary,
      duration,
      budgetType,
      applicationDeadline: deadline,
    });

    if (!job) {
      return NextResponse.json(
        { message: "No such job is created", success: false },
        { status: 404 }
      );
    }

    // 👤 Assign roles
    if (user.role === "client") {
      job.owner = userId;
      job.freelancerAccepted = otherUserId;
    } else {
      job.owner = otherUserId;
      job.freelancerAccepted = userId;
    }

    job.status = "specific";
    await job.save();

    // 🔔 Notification
    await Notification.create({
      sendersDetail: userId,
      recieversDetail: otherUserId,
      category: "Proposals",
      message: `${user.fullName} sent you a job proposal`,
    });

    // 💬 Message
    const message = await Message.create({
      sendersId: userId,
      recieversId: otherUserId,
      message: "Project Brief Added",
      projectBrief: [job._id],
    });

    const populatedMessage = await Message.findById(message._id).populate(
      "projectBrief"
    );

    // 🧵 Conversation
    let conversation = await Conversation.findOne({
      participants: { $all: [userId, otherUserId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [userId, otherUserId],
        messages: [message._id],
      });
    } else {
      conversation.messages.push(message._id);
      await conversation.save();
    }

    return NextResponse.json(
      {
        message: "Job and Message created successfully",
        success: true,
        job,
        messageData: populatedMessage,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error in proposeJob route:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
