import { Link } from "react-router-dom";
import { ArrowRight, Ticket } from "lucide-react";
import type { SupportTicket } from "../types/dashboard.types";

interface Props {
  tickets: SupportTicket[];
  loading: boolean;
  error: boolean;
}

function statusClass(status: SupportTicket["status"]) {
  const styles = {
    open: "bg-blue-50 text-blue-700",
    in_progress: "bg-amber-50 text-amber-700",
    resolved: "bg-emerald-50 text-emerald-700",
    closed: "bg-slate-100 text-slate-600",
  };

  return styles[status] || styles.open;
}

export default function RecentTickets({
  tickets,
  loading,
  error,
}: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-30px_rgba(15,23,42,.25)]">
      <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:px-6">
        <div>
          <h3 className="font-semibold text-slate-900">
            Recent support tickets
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Track your support requests
          </p>
        </div>

        <Link
          to="/tickets"
          className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">
            Loading tickets...
          </p>
        ) : error ? (
          <p className="p-6 text-sm text-red-600">
            Unable to load tickets.
          </p>
        ) : tickets.length === 0 ? (
          <div className="p-8 text-center">
            <Ticket className="mx-auto text-slate-300" size={28} />
            <p className="mt-3 text-sm font-medium text-slate-700">
              No support tickets
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tickets created during support conversations will appear here.
            </p>
          </div>
        ) : (
          tickets.slice(0, 5).map((ticket) => (
            <div
              key={ticket._id}
              className="flex flex-wrap items-center justify-between gap-3 p-5"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">
                  {ticket.ticketNumber}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-slate-800">
                  {ticket.subject}
                </p>
                <p className="mt-1 text-xs capitalize text-slate-500">
                  {ticket.category} · {ticket.priority} priority
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${statusClass(ticket.status)}`}
              >
                {ticket.status.replace("_", " ")}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}