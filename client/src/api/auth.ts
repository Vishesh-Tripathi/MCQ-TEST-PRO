import { api } from "./client";
import type { User } from "../types";

export async function registerRequest(name: string, email: string, password: string) {
  const { data } = await api.post<{ token: string; user: User }>("/auth/register", { name, email, password });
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
