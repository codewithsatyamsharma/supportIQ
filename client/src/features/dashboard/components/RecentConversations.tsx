import { Link } from "react-router-dom";
import { MessageSquare, ArrowRight } from "lucide-react";
import type { Conversation } from "../types/dashboard.types";

interface Props {
  conversations: Conversation[];
  loading: boolean;
  error: boolean;
}

export default function RecentConversations({
  conversations,
  loading,
  error,
}: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-30px_rgba(15,23,42,.25)]">
      <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:px-6">
        <div>
          <h3 className="font-semibold text-slate-900">
            Recent conversations
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Your latest AI support sessions
          </p>
        </div>

        <Link
          to="/chat"
          className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">
            Loading conversations...
          </p>
        ) : error ? (
          <p className="p-6 text-sm text-red-600">
            Unable to load conversations.
          </p>
        ) : conversations.length === 0 ? (
          <div className="p-8 text-center">
            <MessageSquare className="mx-auto text-slate-300" size={28} />
            <p className="mt-3 text-sm font-medium text-slate-700">
              No conversations yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Start a conversation with the AI assistant.
            </p>
            <Link
              to="/chat"
              className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Start chatting
            </Link>
          </div>
        ) : (
          conversations.slice(0, 5).map((conversation) => (
            <div
              key={conversation._id}
              className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-lg bg-brand-50 p-2.5 text-brand-600">
                  <MessageSquare size={18} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {conversation.title || "New conversation"}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Updated{" "}
                    {new Date(
                      conversation.lastActivityAt || conversation.createdAt
                    ).toLocaleString()}
                  </p>
                </div>
              </div>

              <Link
                to={`/chat?conversationId=${conversation._id}`}
                className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                Open
              </Link>
            </div>
          ))
        )}
      </div>
    </section>
  );
}