import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import Application from "@/models/applicationModel";
import Job from "@/models/jobModels";
import Rank from "@/models/rankSchema";
import Notification from "@/models/notificationSchema";

export const runtime = "nodejs";

export async function POST(req, { params }) {
  try {
    await dbConnect();

    const userId = await getUserIdFromRequest(req);
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "No Such User Found", success: false },
        { status: 404 }
      );
    }

    const { status } = await req.json();
    const applicationId = params.id;

    const application = await Application.findById(applicationId).populate("job");
    if (!application) {
      return NextResponse.json(
        { message: "No Such Application found", success: false },
        { status: 400 }
      );
    }

    const job = application.job;
    const applicantId = application?.applicant?.user;

    const client = await User.findById(job?.owner);
    if (!client) {
      return NextResponse.json(
        { message: "No Client is found", success: false },
        { status: 404 }
      );
    }

    application.status = status;

    // ❌ REJECTED FLOW
    if (status === "rejected") {
      await User.findByIdAndUpdate(applicantId, {
        $addToSet: { rejectedJobs: job?._id },
        $inc: { proposalsRejected: 1 },
      });

      await Application.findByIdAndDelete(applicationId);

      return NextResponse.json(
        { message: "Application Rejected", success: true },
        { status: 200 }
      );
    }

    // ✅ ACCEPTED FLOW
    if (status === "accepted") {
      const freelancer = await User.findById(applicantId);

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

      // ⏱ Timeline logic
      const estimatedTimeLine = application?.applicant?.estimatedTimeLine;
      if (estimatedTimeLine) {
        const numbers = estimatedTimeLine.match(/\d+/g)?.map(Number);
        if (numbers?.length) {
          const maxWeeks = Math.max(...numbers);
          const newDeadline = new Date();
          newDeadline.setDate(newDeadline.getDate() + maxWeeks * 7);

          await Job.findByIdAndUpdate(job?._id, {
            applicationDeadline: newDeadline,
          });
        }
      }

      // 💰 Payment updates
      const yourBid = Number(application?.applicant?.yourBid) || 0;
      await Job.findByIdAndUpdate(job?._id, {
        salary: yourBid,
        "paymentStatus.advancePaid": true,
        "paymentStatus.advancePaidAt": new Date(),
      });

      // 👤 Freelancer updates
      await User.findByIdAndUpdate(applicantId, {
        $addToSet: {
          activeJobs: job._id,
          connectedClient: application.owner,
        },
        $inc: { proposalsAccepted: 1 },
      });

      // 👤 Client updates
      await User.findByIdAndUpdate(user._id, {
        $addToSet: { activeJobs: job._id },
      });

      // 🔗 Connect client ↔ freelancer
      const alreadyConnected = client?.connectedFreelancers?.some(
        (entry) => entry.freelancer.toString() === applicantId.toString()
      );

      if (!alreadyConnected) {
        await User.findByIdAndUpdate(user._id, {
          $addToSet: {
            connectedFreelancers: {
              freelancer: applicantId,
              connectedAt: new Date(),
            },
          },
        });
      }

      // 🧾 Job updates
      await Job.findByIdAndUpdate(job._id, {
        freelancerAccepted: applicantId,
        acceptedApplication: applicationId,
      });

      // 📊 Rank updates
      const usersRank = await Rank.findOne({ userDetails: applicantId });
      if (usersRank) {
        usersRank.rehireRate.totalWork += 1;
        usersRank.conversionRate.acceptedProposals += 1;

        if (freelancer?.connectedClient?.includes(application.owner)) {
          usersRank.rehireRate.sameClient += 1;
        }

        await usersRank.save();
      }

      job.status = "progress";
      await job.save();

      // 🔔 Notification
      await Notification.create({
        sendersDetail: client,
        recieversDetail: applicantId,
        category: "Job",
        message: `${client?.fullName} accepted your job application`,
      });

      await application.save();

      const updatedClient = await User.findById(client._id);

      return NextResponse.json(
        {
          message: "Status Updated Successfully",
          success: true,
          updatedClient,
          updatedFreelancer: freelancer,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Unhandled status value", success: false },
      { status: 400 }
    );
  } catch (error) {
    console.error("❌ Error in updateStatus controller:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
