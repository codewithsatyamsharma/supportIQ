import { useEffect, useRef } from "react";
import { Bot, Sparkles } from "lucide-react";

import type { ChatMessage as ChatMessageType } from "../types/chat.types";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

interface Props {
  messages: ChatMessageType[];
  loading: boolean;
  sending: boolean;
  error?: string;
  onSend: (message: string) => void;
}

export default function ChatWindow({
  messages,
  loading,
  sending,
  error,
  onSend,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, sending]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-4xl space-y-6">
          {loading ? (
            <p className="py-10 text-center text-sm text-slate-400">
              Loading conversation...
            </p>
          ) : messages.length === 0 ? (
            <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
              <div className="rounded-2xl bg-brand-100 p-4 text-brand-600">
                <Bot size={32} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                How can I help you?
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Ask me about your orders, shipping, refunds, payments
                or cancellations.
              </p>

              <div className="mt-7 grid w-full max-w-xl gap-3 sm:grid-cols-2">
                {[
                  "Where is my latest order?",
                  "What is your refund policy?",
                  "How long does shipping take?",
                  "Can I cancel my order?",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => onSend(suggestion)}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <Sparkles size={16} className="shrink-0" />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <ChatMessage
                key={message._id ?? `${message.role}-${index}`}
                message={message}
              />
            ))
          )}

          {sending && (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <Bot size={19} />
              </div>

              <div className="rounded-xl border bg-white px-4 py-3 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <span className="animate-pulse">SupportIQ is thinking</span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-500" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-500 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-500 [animation-delay:300ms]" />
                  </span>
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <ChatInput onSend={onSend} disabled={sending || loading} />
    </div>
  );
}