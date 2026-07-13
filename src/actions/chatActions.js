"use server";

import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import Message from "@/models/Message";
import { chatMessageSchema, workspaceIdSchema } from "@/validations/validations";
import { getWorkspaceAccess } from "@/validations/workspaceAccess";
import { pusherServer } from "@/lib/pusher.server";

export async function sendChatMessage(workSpaceId, text) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return { error: "Please sign in before sending a message." };

    const workspaceValidation = workspaceIdSchema.safeParse(workSpaceId);
    const messageValidation = chatMessageSchema.safeParse(text);
    if (!workspaceValidation.success) return { error: "Invalid workspace." };
    if (!messageValidation.success) return { error: messageValidation.error.issues[0].message };

    const access = await getWorkspaceAccess(workspaceValidation.data, session.user.id);
    if (!access?.canWrite) return { error: "You do not have permission to send messages here." };

    const newMessage = await Message.create({
      text: messageValidation.data,
      workSpaceId: workspaceValidation.data,
      senderId: session.user.id,
      senderName: session.user.name || session.user.email || "Anonymous",
    });
    const message = {
      _id: newMessage._id.toString(),
      text: newMessage.text,
      workSpaceId: newMessage.workSpaceId.toString(),
      senderId: newMessage.senderId.toString(),
      senderName: newMessage.senderName,
      createdAt: newMessage.createdAt.toISOString(),
    };

    if (pusherServer) {
      try {
        await pusherServer.trigger(`workspace-${workspaceValidation.data}`, "new-message", message);
      } catch (error) {
        console.error("Realtime chat broadcast failed", error);
      }
    }

    return { success: true, message };
  } catch (error) {
    console.error("Chat send error", error);
    return { error: "Failed to send message." };
  }
}
export async function getChatMessages(workSpaceId) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return [];

    const validation = workspaceIdSchema.safeParse(workSpaceId);
    if (!validation.success || !(await getWorkspaceAccess(validation.data, session.user.id))) return [];

    const messages = await Message.find({ workSpaceId: validation.data }).sort({ createdAt: 1 }).limit(50);
    return JSON.parse(JSON.stringify(messages));
  } catch (error) {
    console.error("Chat fetch error", error);
    return [];
  }
}
