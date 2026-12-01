import api from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type {
  Conversation,
  SupportTicket,
} from "../types/dashboard.types";

export const dashboardApi = {
  getConversations: async (): Promise<Conversation[]> => {
    const { data } = await api.get(ENDPOINTS.CONVERSATIONS.BASE);

    return data.conversations ?? [];
  },

  getTickets: async (): Promise<SupportTicket[]> => {
    const { data } = await api.get(ENDPOINTS.TICKETS.BASE);

    return data.tickets ?? [];
  },
};