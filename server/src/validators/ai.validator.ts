
import { z } from "zod";

export const chatSchema = z.object({
  message: z.string().trim().min(1).max(4000),
});

export const orderToolSchema = z.object({
  orderNumber: z.string().trim().min(3).max(40),
});

export const customerToolSchema = z.object({});

export const ticketToolSchema = z.object({
  subject: z.string().trim().min(5).max(120),
  description: z.string().trim().min(10).max(2000),
  category: z.enum([
    "order",
    "payment",
    "refund",
    "shipping",
    "technical",
    "other",
  ]),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

export type ChatInput = z.infer<typeof chatSchema>;
