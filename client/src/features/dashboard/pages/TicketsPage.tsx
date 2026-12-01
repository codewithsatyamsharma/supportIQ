import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CircleAlert, CircleCheck, Clock3, LifeBuoy, Search, Ticket } from "lucide-react";
import { useDashboardTickets } from "../hooks/useDashboard";
import type { SupportTicket } from "../types/dashboard.types";

const statusStyles: Record<SupportTicket["status"], string> = {
  open: "bg-blue-50 text-blue-700 ring-blue-100",
  in_progress: "bg-amber-50 text-amber-700 ring-amber-100",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};
const priorityStyles: Record<SupportTicket["priority"], string> = {
  low: "text-slate-500",
  medium: "text-amber-700",
  high: "text-rose-700",
};

export default function TicketsPage() {
  const query = useDashboardTickets();
  const [search, setSearch] = useState("");
  const tickets = (query.data ?? []).filter((ticket) => `${ticket.ticketNumber} ${ticket.subject} ${ticket.category}`.toLowerCase().includes(search.toLowerCase()));
  const activeCount = (query.data ?? []).filter((ticket) => ticket.status === "open" || ticket.status === "in_progress").length;
  const resolvedCount = (query.data ?? []).filter((ticket) => ticket.status === "resolved" || ticket.status === "closed").length;

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-sm font-semibold text-brand-600">Your support</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Support tickets</h1><p className="mt-2 text-sm text-slate-500">Keep track of the help you’ve requested.</p></div>
        <Link to="/chat" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:-translate-y-0.5 hover:bg-brand-700">Get support <ArrowRight size={16} /></Link>
      </header>
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="rounded-xl bg-brand-50 p-2.5 text-brand-600"><Ticket size={19} /></span><span className="text-sm font-medium text-slate-500">All tickets</span></div><p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{query.isLoading ? "—" : (query.data ?? []).length}</p></div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="rounded-xl bg-amber-50 p-2.5 text-amber-600"><Clock3 size={19} /></span><span className="text-sm font-medium text-slate-500">In progress</span></div><p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{query.isLoading ? "—" : activeCount}</p></div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600"><CircleCheck size={19} /></span><span className="text-sm font-medium text-slate-500">Resolved</span></div><p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{query.isLoading ? "—" : resolvedCount}</p></div>
      </section>
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-30px_rgba(15,23,42,.25)]">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6"><div><h2 className="font-semibold text-slate-900">Ticket history</h2><p className="mt-1 text-xs text-slate-500">Updates from your support conversations</p></div><label className="relative block w-full sm:w-64"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tickets" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100" /></label></div>
        {query.isLoading ? <p className="p-8 text-center text-sm text-slate-500">Loading your tickets…</p> : query.isError ? <div className="p-10 text-center"><CircleAlert className="mx-auto text-rose-500" size={24} /><p className="mt-3 text-sm font-medium text-slate-800">Tickets couldn’t be loaded</p><p className="mt-1 text-sm text-slate-500">Please refresh and try again.</p></div> : tickets.length === 0 ? <div className="p-12 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><LifeBuoy size={24} /></span><h3 className="mt-4 font-semibold text-slate-900">{search ? "No matching tickets" : "You’re all caught up"}</h3><p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500">{search ? "Try another ticket number or subject." : "When you ask our support assistant for help, your tickets will appear here."}</p>{!search && <Link to="/chat" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-600">Start a conversation <ArrowRight size={16} /></Link>}</div> : <div className="divide-y divide-slate-100">{tickets.map((ticket) => <article key={ticket._id} className="flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="text-xs font-semibold tracking-wide text-slate-400">{ticket.ticketNumber}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium capitalize text-slate-600">{ticket.category}</span></div><h3 className="mt-2 truncate text-sm font-semibold text-slate-900">{ticket.subject}</h3><p className="mt-1 text-xs text-slate-500">Created {new Date(ticket.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}<span className={`ml-3 font-semibold capitalize ${priorityStyles[ticket.priority]}`}>{ticket.priority} priority</span></p></div><span className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${statusStyles[ticket.status]}`}>{ticket.status.replace("_", " ")}</span></article>)}</div>}
      </section>
    </div>
  );
}
