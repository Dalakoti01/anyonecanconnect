import crypto from "crypto";
import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Application from "@/models/applicationModel";
import Job from "@/models/jobModels";
import User from "@/models/userModels";
import Payment from "@/models/paymentSchema";
import Rank from "@/models/rankSchema";
import Notification from "@/models/notificationSchema";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();

    const clientId = await getUserIdFromRequest(req);
    if (!clientId)
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      applicationId,
    } = await req.json();

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature)
      return NextResponse.json(
        { success: false, message: "Invalid signature" },
        { status: 400 },
      );

    const application =
      await Application.findById(applicationId).populate("job");
    const job = application.job;
    const freelancerId = application.applicant.user;

    const totalAmount = Number(application.applicant.yourBid);
    const advanceAmount = Math.floor(totalAmount / 2);

    // Prevent double processing
    const alreadyPaid = await Payment.findOne({
      razorpay_order_id,
    });

    if (alreadyPaid)
      return NextResponse.json(
        { success: true, message: "Already processed" },
        { status: 200 },
      );

    /* -------- Create Payment Document -------- */
    await Payment.create({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      application: applicationId,
      job: job._id,
      freelancer: freelancerId,
      owner: clientId,
      paymentType: "Advance",
      amount: advanceAmount,
      status: "Half",
    });

    const pendingExists = await Payment.findOne({
      application: applicationId,
      paymentType: "Complete",
      status: "Pending",
    });

    if (!pendingExists) {
      await Payment.create({
        application: applicationId,
        job: job._id,
        freelancer: freelancerId,
        owner: clientId,
        paymentType: "Complete",
        amount: advanceAmount,
        status: "Pending",
      });
    }

    /* -------- YOUR ACCEPTED LOGIC -------- */

    const freelancer = await User.findById(freelancerId);

    freelancer.freeJobsGiven += 1;
    if (freelancer.freeJobsGiven >= 2) {
      freelancer.freelancerApplicable = false;
    }
    await freelancer.save();

    await Job.findByIdAndUpdate(job._id, {
      salary: totalAmount,
      "paymentStatus.advancePaid": true,
      "paymentStatus.advancePaidAt": new Date(),
      freelancerAccepted: freelancerId,
      acceptedApplication: applicationId,
      status: "progress",
    });

    await User.findByIdAndUpdate(freelancerId, {
      $addToSet: { activeJobs: job._id },
      $inc: { proposalsAccepted: 1 },
    });

    await User.findByIdAndUpdate(clientId, {
      $addToSet: { activeJobs: job._id },
    });

    await Notification.create({
      sendersDetail: clientId,
      recieversDetail: freelancerId,
      category: "Job",
      message: "Your proposal has been accepted 🎉",
    });

    application.status = "accepted";
    await application.save();

    const updatedClient = await User.findById(clientId);

    return NextResponse.json(
      {
        success: true,
        updatedClient,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Payment verification failed" },
      { status: 500 },
    );
  }
}
