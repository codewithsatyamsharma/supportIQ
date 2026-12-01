import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import ChatSidebar from "../components/ChatSidebar";
import ChatHeader from "../components/ChatHeader";
import ChatWindow from "../components/ChatWindow";

import {
  useConversations,
  useConversation,
  useCreateConversation,
  useSendMessage,
  CHAT_KEYS,
} from "../hooks/useChat";

import { getApiError } from "../../../lib/getApiError";
import { useQueryClient } from "@tanstack/react-query";

export default function ChatPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [chatError, setChatError] = useState("");

  const conversationId = searchParams.get("conversationId") ?? undefined;

  const queryClient = useQueryClient();

  const conversationsQuery = useConversations();
  const conversationQuery = useConversation(conversationId);

  const createMutation = useCreateConversation();
  const sendMutation = useSendMessage();

  const conversations = conversationsQuery.data ?? [];
  const messages = conversationQuery.data?.messages ?? [];

  const handleNewChat = async () => {
    setChatError("");

    try {
      const conversation = await createMutation.mutateAsync();

      setSearchParams({
        conversationId: conversation._id,
      });
    } catch (error) {
      setChatError(getApiError(error));
    }
  };

  const handleSend = async (message: string) => {
    setChatError("");
    let activeConversationId = conversationId;

    try {

      // Create a conversation if this is the first message.
      if (!activeConversationId) {
        const conversation = await createMutation.mutateAsync();

        activeConversationId = conversation._id;

        setSearchParams({
          conversationId: activeConversationId,
        });
      }

      await sendMutation.mutateAsync({
        conversationId: activeConversationId,
        message,
      });

      await queryClient.invalidateQueries({
        queryKey: CHAT_KEYS.conversation(activeConversationId),
      });
    } catch (error) {
      setChatError(getApiError(error));

      // The backend may have saved the user message before
      // the AI provider failed. Reload to show persisted history.
      if (activeConversationId) {
        await queryClient.invalidateQueries({
          queryKey: CHAT_KEYS.conversation(activeConversationId),
        });
      }
    }
  };

  const isSending =
    createMutation.isPending || sendMutation.isPending;

  const isLoadingConversation =
    Boolean(conversationId) && conversationQuery.isLoading;

  return (
    <div className="fixed inset-0 flex bg-white lg:static lg:h-[calc(100dvh-148px)] lg:overflow-hidden">
      <div className="hidden w-72 shrink-0 lg:block">
        <ChatSidebar
          conversations={conversations}
          activeId={conversationId}
          loading={conversationsQuery.isLoading}
          onNewChat={handleNewChat}
          creating={createMutation.isPending}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader />

        {conversationsQuery.isError && (
          <p className="border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700">
            Unable to load conversation history.
          </p>
        )}

        <ChatWindow
          messages={messages}
          loading={isLoadingConversation}
          sending={isSending}
          error={chatError || (conversationQuery.isError ? "Unable to load this conversation." : "")}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}