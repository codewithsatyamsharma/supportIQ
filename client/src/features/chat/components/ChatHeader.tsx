import { ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function ChatHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <Link
          to="/dashboard"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Back to dashboard"
        >
          <ArrowLeft size={19} />
        </Link>

        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-indigo-100 text-brand-600 ring-1 ring-brand-200/70">
          <Sparkles size={19} />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            SupportIQ Assistant
          </h2>
          <p className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            AI assistant
          </p>
        </div>
      </div>

      <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 sm:block">
        OpenRouter AI
      </span>
    </header>
  );
}