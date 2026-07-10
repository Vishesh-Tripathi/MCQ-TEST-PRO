import { Schema, model, type Document, type Types } from "mongoose";

export type QuizMode = "practice" | "mock";

export interface IAttemptAnswer {
  questionId: Types.ObjectId;
  selectedAnswer: 1 | 2 | 3 | 4 | null;
  isCorrect: boolean;
  markedForReview: boolean;
}

export interface IQuizAttempt extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  group: Types.ObjectId;
  mode: QuizMode;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  accuracy: number;
  timeTaken: number;
  answers: IAttemptAnswer[];
  createdAt: Date;
}

const attemptAnswerSchema = new Schema<IAttemptAnswer>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    selectedAnswer: { type: Number, min: 1, max: 4, default: null },
    isCorrect: { type: Boolean, required: true },
    markedForReview: { type: Boolean, default: false },
  },
  { _id: false }
);

const quizAttemptSchema = new Schema<IQuizAttempt>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  group: { type: Schema.Types.ObjectId, ref: "QuestionGroup", required: true },
  mode: { type: String, enum: ["practice", "mock"], required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  correctCount: { type: Number, required: true },
  wrongCount: { type: Number, required: true },
  unattemptedCount: { type: Number, required: true },
  accuracy: { type: Number, required: true },
  timeTaken: { type: Number, required: true },
  answers: { type: [attemptAnswerSchema], default: [] },
  createdAt: { type: Date, default: Date.now },
});

// Compound index for better query performance
quizAttemptSchema.index({ user: 1, createdAt: -1 });
quizAttemptSchema.index({ user: 1, group: 1 });

export const QuizAttempt = model<IQuizAttempt>("QuizAttempt", quizAttemptSchema);
});

export const QuizAttempt = model<IQuizAttempt>("QuizAttempt", quizAttemptSchema);
