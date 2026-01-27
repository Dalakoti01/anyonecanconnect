import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Conversation from "@/models/conversationSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function GET(req) {
  await dbConnect();

  try {
    const currentUserId = await getUserIdFromRequest(req);
    console.log("Current User ID:", currentUserId);

    // 🔒 AUTH GUARD (CRITICAL)
    if (!currentUserId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const currentUserStr = currentUserId.toString();

    const conversations = await Conversation.find({
      participants: currentUserId,
    });

    const otherUserIds = new Set();

    conversations.forEach((conv) => {
      if (!Array.isArray(conv.participants)) return;

      conv.participants.forEach((participantId) => {
        if (!participantId) return;

        const participantStr = participantId.toString();
        if (participantStr !== currentUserStr) {
          otherUserIds.add(participantStr);
        }
      });
    });

    const clients = await User.find({
      _id: { $in: Array.from(otherUserIds) },
      role: "client",
    });

    return NextResponse.json(
      { success: true, clients },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error in getClientContacts:", err);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
