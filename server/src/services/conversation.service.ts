
import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";

export const createConversation = async (userId: string) => {
  return Conversation.create({
    userId,
    title: "New conversation",
    messages: [],
    lastActivityAt: new Date(),
  });
};

export const getUserConversations = async (userId: string) => {
  return Conversation.find({ userId })
    .select("-messages")
    .sort({ lastActivityAt: -1 })
    .lean();
};

export const getUserConversation = async (
  userId: string,
  conversationId: string
) => {
  if (!mongoose.isValidObjectId(conversationId)) {
    return null;
  }

  return Conversation.findOne({
    _id: conversationId,
    userId,
  });
};

export const deleteUserConversation = async (
  userId: string,
  conversationId: string
) => {
  if (!mongoose.isValidObjectId(conversationId)) {
    return null;
  }

  return Conversation.findOneAndDelete({
    _id: conversationId,
    userId,
  });
};
