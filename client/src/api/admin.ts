import { api } from "./client";
import type { User } from "../types";

export async function searchUsers(search: string) {
  const { data } = await api.get<{ users: User[] }>("/auth/users", { params: search ? { search } : {} });
  return data.users;
}

export async function setUserPremium(id: string, isPremium: boolean) {
  const { data } = await api.patch<{ user: User }>(`/auth/users/${id}/premium`, { isPremium });
  return data.user;
}
