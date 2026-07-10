import { api } from "./client";
import type { QuestionGroup, Difficulty, UploadSummary } from "../types";

export interface GroupFilters {
  search?: string;
  category?: string;
  difficulty?: Difficulty;
}

export interface GroupInput {
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: Difficulty;
}

export async function fetchGroups(filters: GroupFilters = {}) {
  const { data } = await api.get<{ groups: QuestionGroup[] }>("/groups", { params: filters });
  return data.groups;
}

export async function fetchMyGroups() {
  const { data } = await api.get<{ groups: QuestionGroup[] }>("/groups/mine");
  return data.groups;
}

export async function fetchGroup(id: string) {
  const { data } = await api.get<{ group: QuestionGroup }>(`/groups/${id}`);
  return data.group;
}

export async function createGroup(payload: GroupInput) {
  const { data } = await api.post<{ group: QuestionGroup }>("/groups", payload);
  return data.group;
}

export async function updateGroup(id: string, payload: Partial<GroupInput>) {
  const { data } = await api.put<{ group: QuestionGroup }>(`/groups/${id}`, payload);
  return data.group;
}

export async function deleteGroup(id: string) {
  await api.delete(`/groups/${id}`);
}

export async function uploadExcel(groupId: string, file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post<UploadSummary>(`/groups/${groupId}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
