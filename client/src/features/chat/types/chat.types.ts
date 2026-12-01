export type MessageRole = "user" | "assistant";

export interface ToolExecution {
  toolName?: string;
  name?: string;
  arguments?: unknown;
  result?: unknown;
  success?: boolean;
  error?: string;
}

export interface ChatMessage {
  _id?: string;
  role: MessageRole;
  content: string;
  toolExecutions?: ToolExecution[];
  createdAt?: string;
}

export interface Conversation {
  _id: string;
  title: string;
  messages?: ChatMessage[];
  createdAt: string;
  lastActivityAt: string;
}

export interface ConversationListResponse {
  success: boolean;
  conversations: Conversation[];
}

export interface ConversationResponse {
  success: boolean;
  conversation: Conversation;
}

export interface SendMessageResponse {
  success: boolean;
  message?: ChatMessage;
  assistantMessage?: ChatMessage;
  toolExecutions?: ToolExecution[];
  conversation?: Conversation;
}