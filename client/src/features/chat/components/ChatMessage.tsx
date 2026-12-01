import { Bot, User } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "../types/chat.types";

import ToolExecution from "./ToolExecution";

interface Props {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? "bg-slate-200 text-slate-700"
            : "bg-brand-100 text-brand-700"
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={19} />}
      </div>

      <div
        className={`min-w-0 max-w-[85%] sm:max-w-[75%] ${
          isUser ? "text-right" : ""
        }`}
      >
        <p className="mb-1 text-xs font-semibold text-slate-500">
          {isUser ? "You" : "SupportIQ"}
        </p>

        <div
          className={`rounded-2xl px-4 py-3 text-left text-sm leading-7 ${
            isUser
              ? "rounded-tr-sm bg-brand-600 text-white"
              : "rounded-tl-sm border border-slate-200 bg-white text-slate-800"
          }`}
        >
          <p className="whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>

        {!isUser && message.toolExecutions?.length ? (
          <ToolExecution executions={message.toolExecutions} />
        ) : null}

        {message.createdAt && (
          <p className="mt-1 text-[10px] text-slate-400">
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}
      </div>
    </div>
  );
}