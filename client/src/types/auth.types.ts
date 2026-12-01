export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "support_admin";
}

export interface AuthResponse {
  success: boolean;
  user: AuthUser;
  message?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}