
import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import { protect } from "../middleware/auth.middleware.js";
import { chatWithAI } from "../controllers/ai.controller.js";

const router = Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Please try again shortly.",
  },
});

router.use(protect);
router.use(aiLimiter);

router.post("/chat", chatWithAI);

export default router;
