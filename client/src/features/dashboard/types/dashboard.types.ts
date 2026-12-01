export interface Conversation {
  _id: string;
  title: string;
  lastActivityAt: string;
  createdAt: string;
}

export interface SupportTicket {
  _id: string;
  ticketNumber: string;
  subject: string;
  category: string;
  priority: "low" | "medium" | "high";
  status: "open" | "in_progress" | "resolved" | "closed";
  createdAt: string;
}

export interface DashboardListResponse<T> {
  success: boolean;
  conversations?: T[];
  tickets?: T[];
}