export const supportTools = [
  {
    type: "function",
    function: {
      name: "getOrderStatus",
      description: "Get the status, payment information, tracking number and estimated delivery of an order belonging to the authenticated customer.",
      parameters: {
        type: "object",
        properties: {
          orderNumber: { type: "string", description: "The customer's order number, for example ORD-1001" },
        },
        required: ["orderNumber"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getCustomerDetails",
      description: "Retrieve the authenticated customer's basic account and loyalty information.",
      parameters: { type: "object", properties: {}, additionalProperties: false },
    },
  },
  {
    type: "function",
    function: {
      name: "createSupportTicket",
      description: "Create a support ticket only when the customer explicitly requests help from a human or asks to open a support ticket.",
      parameters: {
        type: "object",
        properties: {
          subject: { type: "string", description: "Short title describing the customer's issue" },
          description: { type: "string", description: "Clear description of the issue" },
          category: { type: "string", enum: ["order", "payment", "refund", "shipping", "technical", "other"] },
          priority: { type: "string", enum: ["low", "medium", "high"] },
        },
        required: ["subject", "description", "category"],
        additionalProperties: false,
      },
    },
  },
] as const;
