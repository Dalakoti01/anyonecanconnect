import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Conversation from "@/models/conversationSchema";
import Message from "@/models/messageSchema";
import Notification from "@/models/notificationSchema";
import User from "@/models/userModels";

export const runtime = "nodejs";

export async function POST(req, { params }) {
  await dbConnect();

  try {
    const senderId = await getUserIdFromRequest(req);
    const { id: receiverId } = await params;

    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { success: false, message: "Message cannot be empty" },
        { status: 400 }
      );
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = await Message.create({
      message,
      sendersId: senderId,
      recieversId: receiverId,
    });

    conversation.messages.push(newMessage._id);
    await conversation.save();

    const sender = await User.findById(senderId);

    const notification = await Notification.create({
      sendersDetail: senderId,
      recieversDetail: receiverId,
      category: "Message",
      message: `${sender?.fullName} sent you a message`,
    });

    /* -----------------------------------------
       🔥 TELL SOCKET SERVER TO EMIT (HTTP)
    ------------------------------------------*/
    // after creating newMessage and notification

if (process.env.ENABLE_SOCKET === "true") {
  try {
    await fetch(`${process.env.SOCKET_SERVER_URL}/emit-message`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        receiverId,
        message: newMessage,
        notification,
      }),
    });
  } catch (err) {
    console.error("Socket emit failed:", err.message);
  }
}


    return NextResponse.json({
      success: true,
      newMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
