import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Application from "@/models/applicationModel";
import User from "@/models/userModels";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";

export const runtime = "nodejs";

export async function POST(req, { params }) {
  try {
    await dbConnect();

    // ✅ Auth
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized", success: false },
        { status: 401 }
      );
    }

    const applicationId = params.id;
    const body = await req.json();

    const {
      coverLetter,
      yourApproach,
      estimatedTimeLine,
      yourBid,
      portfolio,
      questionsForClient,
      paymentDeliveryTerms,
    } = body;

    // ✅ Basic validation
    if (!coverLetter || !yourApproach || !estimatedTimeLine || !yourBid) {
      return NextResponse.json(
        { message: "Missing required fields", success: false },
        { status: 400 }
      );
    }

    // ✅ Fetch application
    const application = await Application.findById(applicationId)
      .populate("job")
      .populate("owner");

    if (!application) {
      return NextResponse.json(
        { message: "Application not found", success: false },
        { status: 404 }
      );
    }

    // ✅ Ownership check (VERY IMPORTANT)
    if (application.applicant.user.toString() !== userId.toString()) {
      return NextResponse.json(
        { message: "Not allowed to update this application", success: false },
        { status: 403 }
      );
    }

    // ✅ Status check
    if (application.status !== "pending") {
      return NextResponse.json(
        {
          message: "Only pending applications can be updated",
          success: false,
        },
        { status: 400 }
      );
    }

    // ✅ Update applicant fields
    application.applicant.coverLetter = coverLetter;
    application.applicant.yourApproach = yourApproach;
    application.applicant.estimatedTimeLine = estimatedTimeLine;
    application.applicant.yourBid = yourBid;
    application.applicant.portfolio = portfolio;
    application.applicant.questionsForClient = questionsForClient;
    application.applicant.paymentDeliveryTerms = paymentDeliveryTerms;

    await application.save();

    // ✅ Return updated application (for Redux)
    return NextResponse.json(
      {
        message: "Application updated successfully",
        success: true,
        application,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update Application Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
