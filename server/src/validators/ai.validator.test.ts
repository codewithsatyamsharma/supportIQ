import { describe, expect, it } from "vitest";
import { chatSchema, orderToolSchema, ticketToolSchema } from "./ai.validator.js";

describe("AI request and tool validation", () => {
  it("trims a non-empty chat message and enforces the size limit", () => {
    expect(chatSchema.parse({ message: "  Where is my order?  " }).message).toBe("Where is my order?");
    expect(chatSchema.safeParse({ message: "  " }).success).toBe(false);
    expect(chatSchema.safeParse({ message: "x".repeat(4001) }).success).toBe(false);
  });

  it("trims order numbers and rejects invalid lengths", () => {
    expect(orderToolSchema.parse({ orderNumber: " ORD-1001 " }).orderNumber).toBe("ORD-1001");
    expect(orderToolSchema.safeParse({ orderNumber: "x" }).success).toBe(false);
  });

  it("validates ticket input and supplies the default priority", () => {
    expect(ticketToolSchema.parse({
      subject: "Refund request",
      description: "Please review my refund request.",
      category: "refund",
    }).priority).toBe("medium");
    expect(ticketToolSchema.safeParse({
      subject: "Help",
      description: "Too short",
      category: "unsupported",
    }).success).toBe(false);
  });
});
