import dbConnect from "@/lib/dbConnect";
import Conversation from "@/models/conversationSchema";
import { NextResponse } from "next/server";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Message from "@/models/messageSchema";

export const runtime = "nodejs";

export async function GET(req, { params }) {
  await dbConnect();

  try {
    const ladka = await getUserIdFromRequest(req); // sender

    // ✅ CORRECT WAY (important)
    const { id: ladki } = await params;

    const conversation = await Conversation.findOne({
      participants: { $all: [ladka, ladki] },
    }).populate({
      path: "messages",
      populate: {
        path: "projectBrief",
        model: "Job",
      },
    });

    if (!conversation) {
      return NextResponse.json(
        { message: [], success: true },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: conversation.messages, success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get message error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
