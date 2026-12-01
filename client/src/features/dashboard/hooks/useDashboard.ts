import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "../api/dashboard.api";

export function useDashboardConversations() {
  return useQuery({
    queryKey: ["dashboard", "conversations"],
    queryFn: dashboardApi.getConversations,
    staleTime: 30_000,
  });
}

export function useDashboardTickets() {
  return useQuery({
    queryKey: ["dashboard", "tickets"],
    queryFn: dashboardApi.getTickets,
    staleTime: 30_000,
  });
}