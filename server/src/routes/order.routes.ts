
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  getOrders,
  getOrderById,
} from "../controllers/order.controller.js";

const router = Router();

router.use(protect);

router.get("/", getOrders);
router.get("/:id", getOrderById);

export default router;
