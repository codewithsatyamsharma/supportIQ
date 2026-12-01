import {
  MessageSquare,
  Ticket,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../auth/hooks/useAuth";
import {
  useDashboardConversations,
  useDashboardTickets,
} from "../hooks/useDashboard";

import StatCard from "../components/StatCard";
import RecentConversations from "../components/RecentConversations";
import RecentTickets from "../components/RecentTickets";

export default function DashboardPage() {
  const { data: user } = useAuth();

  const conversationsQuery = useDashboardConversations();
  const ticketsQuery = useDashboardTickets();

  const conversations = conversationsQuery.data ?? [];
  const tickets = ticketsQuery.data ?? [];

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open" || ticket.status === "in_progress"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "resolved" || ticket.status === "closed"
  ).length;

  const stats = [
    {
      title: "Total conversations",
      value: conversations.length,
      description: "Your support conversations",
      icon: <MessageSquare size={21} />,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total tickets",
      value: tickets.length,
      description: "Support requests created",
      icon: <Ticket size={21} />,
      iconClass: "bg-violet-50 text-violet-600",
    },
    {
      title: "Active tickets",
      value: openTickets,
      description: "Open or in-progress requests",
      icon: <Clock size={21} />,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      title: "Resolved tickets",
      value: resolvedTickets,
      description: "Resolved or closed requests",
      icon: <CheckCircle2 size={21} />,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
  ];

  const isStatsLoading =
    conversationsQuery.isLoading || ticketsQuery.isLoading;

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-brand-600">
            Overview
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "there"}!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening with your support activity.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-brand-100 bg-brand-50 px-4 py-3">
          <Sparkles size={18} className="text-brand-600" />
          <span className="text-sm font-medium text-brand-700">
            AI assistant ready
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">
            Support overview
          </h2>

          {isStatsLoading && (
            <span className="text-xs text-slate-400">
              Updating...
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.title}
              {...stat}
              value={isStatsLoading ? "—" : stat.value}
            />
          ))}
        </div>

        {(conversationsQuery.isError || ticketsQuery.isError) && (
          <p className="mt-3 text-xs text-red-600">
            Some dashboard statistics could not be loaded. Try refreshing the page.
          </p>
        )}
      </section>

      {/* Recent activity */}
      <section className="grid gap-6 xl:grid-cols-2">
        <RecentConversations
          conversations={conversations}
          loading={conversationsQuery.isLoading}
          error={conversationsQuery.isError}
        />

        <RecentTickets
          tickets={tickets}
          loading={ticketsQuery.isLoading}
          error={ticketsQuery.isError}
        />
      </section>

      {/* AI assistant callout */}
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-brand-700 to-indigo-500 p-6 text-white sm:p-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-indigo-100">
            <Sparkles size={19} />
            <span className="text-sm font-medium">
              Powered by OpenRouter
            </span>
          </div>

          <h2 className="mt-4 text-xl font-bold sm:text-2xl">
            Need help with an order or payment?
          </h2>

          <p className="mt-2 text-sm leading-6 text-indigo-100">
            Chat with your AI support assistant to check order status,
            understand policies and create support tickets.
          </p>

          <a
            href="/chat"
            className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-700 transition hover:bg-indigo-50"
          >
            Start a conversation
          </a>
        </div>
      </section>
    </div>
  );
}