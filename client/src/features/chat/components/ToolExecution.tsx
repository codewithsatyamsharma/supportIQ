import { CheckCircle2, AlertCircle, Wrench } from "lucide-react";

import type { ToolExecution as ToolExecutionType } from "../types/chat.types";

interface Props {
  executions: ToolExecutionType[];
}

export default function ToolExecution({ executions }: Props) {
  if (!executions.length) return null;

  return (
    <div className="mt-3 space-y-2">
      {executions.map((execution, index) => {
        const name = execution.toolName || execution.name || "Support tool";
        const successful = execution.success !== false;

        return (
          <div
            key={`${name}-${index}`}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
          >
            <Wrench size={15} className="text-slate-500" />

            <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600">
              {name}
            </span>

            {successful ? (
              <CheckCircle2
                size={15}
                className="text-emerald-600"
              />
            ) : (
              <AlertCircle
                size={15}
                className="text-red-600"
              />
            )}

            <span className="text-xs text-slate-500">
              {successful ? "Completed" : "Failed"}
            </span>
          </div>
        );
      })}
    </div>
  );
}