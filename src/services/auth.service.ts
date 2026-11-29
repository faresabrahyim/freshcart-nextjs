import { api } from "./api";
import type { AuthUser, LoginPayload, RegisterPayload } from "@/types/auth.types";

interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post<AuthResponse>("/auth/signin", payload);
  return data;
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post<AuthResponse>("/auth/signup", payload);
  return data;
}
