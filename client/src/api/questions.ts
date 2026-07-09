import { api } from "./client";
import type { QuizQuestion, AdminQuestion } from "../types";

export type QuestionSelection = { mode: "random"; count: number } | { mode: "range"; start: number; end: number };

export async function fetchQuizQuestions(groupId: string, selection: QuestionSelection) {
  const params = selection.mode === "range" ? { start: selection.start, end: selection.end } : { count: selection.count };
  const { data } = await api.get<{ questions: QuizQuestion[] }>(`/groups/${groupId}/questions`, { params });
  return data.questions;
}

export async function fetchAdminQuestions(groupId: string) {
  const { data } = await api.get<{ questions: AdminQuestion[] }>(`/groups/${groupId}/questions/admin`);
  return data.questions;
}

export async function checkAnswer(questionId: string, selectedAnswer: number) {
  const { data } = await api.post<{ isCorrect: boolean; correctAnswer: number; explanation: string }>(
    `/questions/${questionId}/check`,
    { selectedAnswer }
  );
  return data;
}

export async function deleteQuestion(questionId: string) {
  await api.delete(`/questions/${questionId}`);
}
