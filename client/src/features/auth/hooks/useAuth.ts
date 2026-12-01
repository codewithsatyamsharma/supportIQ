import { useQuery } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";

export const AUTH_QUERY_KEY = ["auth", "me"];

export function useAuth() {
  return useQuery({
    queryKey: AUTH_QUERY_KEY,

    queryFn: async () => {
      const response = await authApi.me();
      return response.user;
    },

    retry: false,
    staleTime: 30_000,
  });
}