import { useState, type FormEvent } from "react";
import { Send, Loader2 } from "lucide-react";

interface Props {
  onSend: (message: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = message.trim();

    if (!trimmed || disabled) return;

    onSend(trimmed);
    setMessage("");
  };

  return (
    <div className="border-t border-slate-200/80 bg-white/95 p-4 backdrop-blur-xl sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-4xl items-end gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_12px_40px_-24px_rgba(15,23,42,.3)] transition focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100"
      >
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Ask about your order, refund, shipping..."
          rows={1}
          maxLength={4000}
          disabled={disabled}
          className="max-h-32 min-h-11 flex-1 resize-y bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400 disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={disabled || !message.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          {disabled ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={17} />
          )}
        </button>
      </form>

      <p className="mx-auto mt-2 max-w-4xl text-center text-[11px] text-slate-400">
        SupportIQ can make mistakes. Verify important order and payment information.
      </p>
    </div>
  );
}