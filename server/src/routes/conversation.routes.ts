
import { Router } from "express";

import { protect } from "../middleware/auth.middleware.js";

import {
  createNewConversation,
  getConversations,
  getConversationById,
  sendConversationMessage,
  deleteConversation,
} from "../controllers/conversation.controller.js";

const router = Router();

router.use(protect);

router.post("/", createNewConversation);
router.get("/", getConversations);
router.get("/:id", getConversationById);
router.post("/:id/messages", sendConversationMessage);
router.delete("/:id", deleteConversation);

export default router;
