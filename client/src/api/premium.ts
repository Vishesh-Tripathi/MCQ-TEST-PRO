import { api } from "./client";

export async function requestPremiumAccess(message: string) {
  const { data } = await api.post<{ message: string }>("/premium/request", { message });
  return data.message;
}
