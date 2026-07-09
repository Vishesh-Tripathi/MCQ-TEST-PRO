import type { Difficulty } from "../types";

export function formatSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `${minutes}m ${seconds}s`;
}

export function difficultyTone(difficulty: Difficulty): "emerald" | "amber" | "rose" {
  if (difficulty === "Easy") return "emerald";
  if (difficulty === "Hard") return "rose";
  return "amber";
}
