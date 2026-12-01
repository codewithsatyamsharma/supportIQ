import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { chatApi } from "../api/chat.api";

export const CHAT_KEYS = {
  conversations: ["chat", "conversations"] as const,

  conversation: (id: string) =>
    ["chat", "conversation", id] as const,
};

export function useConversations() {
  return useQuery({
    queryKey: CHAT_KEYS.conversations,
    queryFn: chatApi.getConversations,
    staleTime: 15_000,
  });
}

export function useConversation(id?: string) {
  return useQuery({
    queryKey: CHAT_KEYS.conversation(id ?? ""),
    queryFn: () => chatApi.getConversation(id!),
    enabled: Boolean(id),
    staleTime: 0,
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: chatApi.createConversation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CHAT_KEYS.conversations,
      });
    },
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      conversationId,
      message,
    }: {
      conversationId: string;
      message: string;
    }) => chatApi.sendMessage(conversationId, message),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: CHAT_KEYS.conversation(
          variables.conversationId
        ),
      });

      queryClient.invalidateQueries({
        queryKey: CHAT_KEYS.conversations,
      });
    },
  });
}