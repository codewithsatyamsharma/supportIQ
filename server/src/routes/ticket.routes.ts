
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";

import {
  getTickets,
  getTicketById,
} from "../controllers/ticket.controller.js";

const router = Router();

router.use(protect);

router.get("/", getTickets);
router.get("/:id", getTicketById);

export default router;
