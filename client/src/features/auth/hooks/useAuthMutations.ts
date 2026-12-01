import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { AUTH_QUERY_KEY } from "./useAuth";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,

    onSuccess: (response) => {
      queryClient.setQueryData(
        AUTH_QUERY_KEY,
        response.user
      );
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.register,

    onSuccess: (response) => {
      queryClient.setQueryData(
        AUTH_QUERY_KEY,
        response.user
      );
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,

    onSuccess: () => {
      queryClient.clear();
    },
  });
}