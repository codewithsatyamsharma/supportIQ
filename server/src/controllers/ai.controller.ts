
import type { Request, Response, NextFunction } from "express";

import { chatSchema } from "../validators/ai.validator.js";
import { generateSupportResponse } from "../services/ai/ai.service.js";

export const chatWithAI = async (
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

    if (!req.authUser) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const result = await generateSupportResponse(
      parsed.data.message,
      {
        userId: req.authUser.userId,
        role: req.authUser.role,
        conversationId: "",
      }
    );

    return res.status(200).json({
      success: true,
      reply: result.message,
      toolExecutions: result.toolExecutions,
    });
  } catch (error) {
    next(error);
  }
};
