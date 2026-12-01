import api from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
} from "../types/auth.types";

export const authApi = {
  me: async (): Promise<AuthResponse> => {
    const { data } = await api.get(ENDPOINTS.AUTH.ME);
    return data;
  },

  login: async (payload: LoginInput): Promise<AuthResponse> => {
    const { data } = await api.post(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );

    return data;
  },

  register: async (payload: RegisterInput): Promise<AuthResponse> => {
    const { data } = await api.post(
      ENDPOINTS.AUTH.REGISTER,
      payload
    );

    return data;
  },

  logout: async (): Promise<void> => {
    await api.post(ENDPOINTS.AUTH.LOGOUT);
  },
};