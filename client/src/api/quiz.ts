import { api } from "./client";
import type { QuizAttempt, QuizMode, DashboardStats, AdminQuestion } from "../types";

export interface SubmitAnswer {
  questionId: string;
  selectedAnswer: number | null;
  markedForReview?: boolean;
}

export interface SubmitAttemptPayload {
  groupId: string;
  mode: QuizMode;
  timeTaken: number;
  answers: SubmitAnswer[];
}

export async function submitQuizAttempt(payload: SubmitAttemptPayload) {
  const { data } = await api.post<{ attempt: QuizAttempt }>("/quiz/submit", payload);
  return data.attempt;
}

export async function fetchAttempts() {
  const { data } = await api.get<{ attempts: QuizAttempt[] }>("/quiz/attempts");
  return data.attempts;
}

export async function fetchAttempt(id: string) {
  const { data } = await api.get<{ attempt: QuizAttempt; questions: AdminQuestion[] }>(`/quiz/attempts/${id}`);
  return data;
}

export async function fetchStats() {
  const { data } = await api.get<DashboardStats>("/quiz/stats");
  return data;
}

export interface AdminSummary {
  totalAttempts: number;
  practiceCount: number;
  mockCount: number;
  avgAccuracy: number;
}

export async function fetchAdminSummary() {
  const { data } = await api.get<AdminSummary>("/quiz/admin/summary");
  return data;
}
