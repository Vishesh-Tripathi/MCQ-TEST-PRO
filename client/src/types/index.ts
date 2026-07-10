export type UserRole = "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isPremium: boolean;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface QuestionGroup {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: Difficulty;
  totalQuestions: number;
  createdBy: string;
  isPrivate: boolean;
  createdAt: string;
}

export interface QuizQuestion {
  _id: string;
  topic: string;
  difficultyLevel: string;
  questionText: string;
  choices: [string, string, string, string];
}

export interface AdminQuestion extends QuizQuestion {
  groupId: string;
  correctAnswer: 1 | 2 | 3 | 4;
  explanation?: string;
}

export type QuizMode = "practice" | "mock";

export interface AttemptAnswer {
  questionId: string;
  selectedAnswer: 1 | 2 | 3 | 4 | null;
  isCorrect: boolean;
  markedForReview: boolean;
}

export interface AttemptGroupRef {
  _id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
}

export interface QuizAttempt {
  _id: string;
  user: string;
  group: AttemptGroupRef | string;
  mode: QuizMode;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  accuracy: number;
  timeTaken: number;
  answers: AttemptAnswer[];
  createdAt: string;
}

export interface DashboardStats {
  totalAttempts: number;
  practiceCount: number;
  mockCount: number;
  bestScore: number;
  avgAccuracy: number;
}

export interface UploadError {
  row: number;
  message: string;
}

export interface UploadSummary {
  inserted: number;
  skipped: number;
  errors: UploadError[];
}
