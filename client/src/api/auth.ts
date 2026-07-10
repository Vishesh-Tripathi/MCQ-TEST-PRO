import { api } from "./client";
import type { User } from "../types";

export async function registerRequest(name: string, email: string, password: string) {
  const { data } = await api.post<{ message: string; email: string }>("/auth/register", { name, email, password });
  return data;
}

export async function verifyOtpRequest(email: string, otp: string) {
  const { data } = await api.post<{ token: string; user: User }>("/auth/verify-otp", { email, otp });
  return data;
}

export async function resendOtpRequest(email: string) {
  const { data } = await api.post<{ message: string }>("/auth/resend-otp", { email });
  return data;
}

export async function loginRequest(email: string, password: string) {
  const { data } = await api.post<{ token: string; user: User }>("/auth/login", { email, password });
  return data;
}

export async function fetchMe() {
  const { data } = await api.get<{ user: User }>("/auth/me");
  return data.user;
}
