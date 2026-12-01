
import mongoose from "mongoose";

import User from "../../models/User.js";
import Customer from "../../models/Customer.js";
import Order from "../../models/Order.js";
import SupportTicket from "../../models/SupportTicket.js";

import {
  orderToolSchema,
  customerToolSchema,
  ticketToolSchema,
} from "../../validators/ai.validator.js";

type ToolContext = {
  userId: string;
  role: "customer" | "support_admin";
  conversationId: string;
};

type ToolResult = {
  success: boolean;
  data?: unknown;
  message?: string;
};

const getOrderStatus = async (
  args: unknown,
  context: ToolContext
): Promise<ToolResult> => {
  const parsed = orderToolSchema.safeParse(args);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid order number.",
    };
  }

  const customer = await Customer.findOne({
    userId: context.userId,
  });

  if (!customer) {
    return {
      success: false,
      message: "Customer profile not found.",
    };
  }

  // Ownership is enforced by the database query.
  const order = await Order.findOne({
    orderNumber: parsed.data.orderNumber,
    customerId: customer._id,
  }).select(
    "orderNumber status paymentStatus paymentMethod trackingNumber estimatedDelivery totalAmount items createdAt"
  );

  if (!order) {
    return {
      success: false,
      message: "Order not found for this customer.",
    };
  }

  return {
    success: true,
    data: {
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      trackingNumber: order.trackingNumber ?? null,
      estimatedDelivery: order.estimatedDelivery ?? null,
      totalAmount: order.totalAmount,
      items: order.items,
    },
  };
};

const getCustomerDetails = async (
  args: unknown,
  context: ToolContext
): Promise<ToolResult> => {
  const parsed = customerToolSchema.safeParse(args);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid customer tool arguments.",
    };
  }

  const [user, customer] = await Promise.all([
    User.findById(context.userId).select("name email"),
    Customer.findOne({ userId: context.userId }),
  ]);

  if (!user || !customer) {
    return {
      success: false,
      message: "Customer profile not found.",
    };
  }

  // Only return the information needed to answer support questions.
  return {
    success: true,
    data: {
      name: user.name,
      email: user.email,
      phone: customer.phone,
      loyaltyTier: customer.loyaltyTier,
      city: customer.address.city,
      state: customer.address.state,
    },
  };
};

const createSupportTicket = async (
  args: unknown,
  context: ToolContext,
  
): Promise<ToolResult> => {
  const parsed = ticketToolSchema.safeParse(args);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid support ticket details.",
    };
  }

  const customer = await Customer.findOne({
    userId: context.userId,
  });

  if (!customer) {
    return {
      success: false,
      message: "Customer profile not found.",
    };
  }

  const ticketNumber = `TKT-${new mongoose.Types.ObjectId()
    .toString()
    .slice(-8)
    .toUpperCase()}`;

 const ticket = await SupportTicket.create({
  ticketNumber,
  userId: context.userId,
  customerId: customer._id,
  conversationId: context.conversationId,
  subject: parsed.data.subject,
  description: parsed.data.description,
  category: parsed.data.category,
  priority: parsed.data.priority,
});

  return {
    success: true,
    data: {
      ticketNumber: ticket.ticketNumber,
      subject: ticket.subject,
      status: ticket.status,
      priority: ticket.priority,
    },
    message: "Support ticket created successfully.",
  };
};

export const executeSupportTool = async (
  name: string,
  args: unknown,
  context: ToolContext
): Promise<ToolResult> => {
  if (context.role !== "customer") {
    return {
      success: false,
      message: "This tool is only available to customer accounts.",
    };
  }

  switch (name) {
    case "getOrderStatus":
      return getOrderStatus(args, context);

    case "getCustomerDetails":
      return getCustomerDetails(args, context);

    case "createSupportTicket":
      return createSupportTicket(args, context);

    default:
      return {
        success: false,
        message: "Unknown or unsupported tool.",
      };
  }
};
