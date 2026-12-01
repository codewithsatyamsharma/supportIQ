
import SupportTicket from "../models/SupportTicket.js";

export const getUserTickets = async (userId: string) => {
  return SupportTicket.find({ userId })
    .sort({ createdAt: -1 })
    .select("-__v")
    .lean();
};

export const getUserTicketById = async (
  userId: string,
  ticketId: string
) => {
  return SupportTicket.findOne({
    _id: ticketId,
    userId,
  }).select("-__v");
};
