
import type { Request, Response, NextFunction } from "express";

import Conversation from "../models/Conversation.js";
import {
  createConversation,
  getUserConversations,
  getUserConversation,
  deleteUserConversation,
} from "../services/conversation.service.js";

import { generateSupportResponse } from "../services/ai/ai.service.js";
import { chatSchema } from "../validators/ai.validator.js";

export const createNewConversation = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const conversation = await createConversation(
      req.authUser!.userId
    );

    return res.status(201).json({
      success: true,
      conversation,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const conversations = await getUserConversations(
      req.authUser!.userId
    );

    return res.status(200).json({
      success: true,
      conversations,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversationById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const conversation = await getUserConversation(
      req.authUser!.userId,
      req.params.id as string
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    return res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    next(error);
  }
};

export const sendConversationMessage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parsed = chatSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid chat message",
        errors: parsed.error.flatten(),
      });
    }

    const userId = req.authUser!.userId;

    const conversation = await getUserConversation(
      userId,
      req.params.id as string
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    const previousHistory = conversation.messages.map((message) => ({
      role: message.role,
      content: message.content,
    }));

    const userMessage = parsed.data.message;

    // Save the user's message before calling the AI.
    conversation.messages.push({
      role: "user",
      content: userMessage,
      toolExecutions: [],
      createdAt: new Date(),
    });

    if (conversation.messages.length === 1) {
      conversation.title =
        userMessage.length > 50
          ? `${userMessage.slice(0, 47)}...`
          : userMessage;
    }

    conversation.lastActivityAt = new Date();

    await conversation.save();

    try {
      const result = await generateSupportResponse(
        userMessage,
        {
          userId,
          role: req.authUser!.role,
          conversationId: conversation._id.toString(),
        },
        previousHistory
      );

      conversation.messages.push({
        role: "assistant",
        content: result.message,
        toolExecutions: result.toolExecutions,
        createdAt: new Date(),
      });

      conversation.lastActivityAt = new Date();

      await conversation.save();

      return res.status(200).json({
        success: true,
        reply: result.message,
        toolExecutions: result.toolExecutions,
        conversationId: conversation._id.toString(),
      });
    } catch (error) {
      // The user's message remains saved, so it is not lost.
      next(error);
    }
  } catch (error) {
    next(error);
  }
};

export const deleteConversation = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const conversation = await deleteUserConversation(
      req.authUser!.userId,
      req.params.id as string
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
