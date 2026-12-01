import { Link } from "react-router-dom";
import {
  Plus,
  MessageSquare,
  ArrowLeft,
  Loader2,
} from "lucide-react";

import type { Conversation } from "../types/chat.types";

interface Props {
  conversations: Conversation[];
  activeId?: string;
  loading: boolean;
  onNewChat: () => void;
  creating: boolean;
}

export default function ChatSidebar({
  conversations,
  activeId,
  loading,
  onNewChat,
  creating,
}: Props) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between border-b px-5">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Dashboard
        </Link>

        <span className="text-xs text-slate-400">SupportIQ</span>
      </div>

      <div className="p-4">
        <button
          onClick={onNewChat}
          disabled={creating}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {creating ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <Plus size={17} />
          )}
          New conversation
        </button>
      </div>

      <div className="px-5 pb-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Recent conversations
        </p>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-5 text-sm text-slate-400">
            <Loader2 size={16} className="animate-spin" />
            Loading...
          </div>
        ) : conversations.length === 0 ? (
          <p className="p-4 text-center text-xs text-slate-400">
            No conversations yet.
          </p>
        ) : (
          conversations.map((conversation) => (
            <Link
              key={conversation._id}
              to={`/chat?conversationId=${conversation._id}`}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                activeId === conversation._id
                  ? "bg-brand-50 font-medium text-brand-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <MessageSquare size={17} className="shrink-0" />

              <span className="truncate">
                {conversation.title || "New conversation"}
              </span>
            </Link>
          ))
        )}
      </div>

      <div className="border-t p-4">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-700">
            AI Support Assistant
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Powered by OpenRouter
          </p>
        </div>
      </div>
    </aside>
  );
}