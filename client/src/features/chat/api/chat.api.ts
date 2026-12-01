import api from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

import type {
  Conversation,
  ChatMessage,
  ToolExecution,
} from "../types/chat.types";

export const chatApi = {
  getConversations: async (): Promise<Conversation[]> => {
    const { data } = await api.get(ENDPOINTS.CONVERSATIONS.BASE);

    return data.conversations ?? [];
  },

  getConversation: async (id: string): Promise<Conversation> => {
    const { data } = await api.get(
      ENDPOINTS.CONVERSATIONS.DETAILS(id)
    );

    return data.conversation;
  },

  createConversation: async (): Promise<Conversation> => {
    const { data } = await api.post(
      ENDPOINTS.CONVERSATIONS.BASE
    );

    return data.conversation;
  },

  sendMessage: async (
    conversationId: string,
    message: string
  ): Promise<SendResult> => {
    const { data } = await api.post(
      ENDPOINTS.CONVERSATIONS.MESSAGES(conversationId),
      { message }
    );

    const assistantMessage: ChatMessage =
      data.assistantMessage ??
      data.message ??
      {
        role: "assistant",
        content: data.response ?? "",
      };

    const toolExecutions: ToolExecution[] =
      data.toolExecutions ??
      assistantMessage.toolExecutions ??
      [];

    return {
      assistantMessage,
      toolExecutions,
      conversation: data.conversation,
    };
  },
};

export interface SendResult {
  assistantMessage: ChatMessage;
  toolExecutions: ToolExecution[];
  conversation?: Conversation;
}