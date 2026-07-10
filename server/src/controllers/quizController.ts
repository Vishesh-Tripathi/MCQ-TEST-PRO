import type { Response } from "express";
import { Types } from "mongoose";
import { Question } from "../models/Question.js";
import { QuizAttempt } from "../models/QuizAttempt.js";
import type { AuthRequest } from "../middleware/auth.js";
import { getCache, setCache, deleteCache } from "../utils/cache.js";

interface SubmittedAnswer {
  questionId: string;
  selectedAnswer: number | null;
  markedForReview?: boolean;
}

export async function submitAttempt(req: AuthRequest, res: Response) {
  const { groupId, mode, timeTaken, answers } = (req.body ?? {}) as {
    groupId?: string;
    mode?: "practice" | "mock";
    timeTaken?: number;
    answers?: SubmittedAnswer[];
  };

  if (!groupId || !mode || !Array.isArray(answers) || answers.length === 0) {
    res.status(400).json({ message: "groupId, mode and answers are required" });
    return;
  }

  const questions = await Question.find({ _id: { $in: answers.map((a) => a.questionId) } })
    .select('_id correctAnswer')
    .lean();
  const questionMap = new Map(questions.map((q) => [q._id.toString(), q]));

  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;

  const gradedAnswers = answers.map((a) => {
    const question = questionMap.get(a.questionId);
    const selected = a.selectedAnswer ?? null;
    let isCorrect = false;
    if (selected == null) {
      unattemptedCount++;
    } else if (question && selected === question.correctAnswer) {
      isCorrect = true;
      correctCount++;
    } else {
      wrongCount++;
    }
    return {
      questionId: new Types.ObjectId(a.questionId),
      selectedAnswer: selected as 1 | 2 | 3 | 4 | null,
      isCorrect,
      markedForReview: Boolean(a.markedForReview),
    };
  });

  const totalQuestions = answers.length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 10000) / 100 : 0;

  const attempt = await QuizAttempt.create({
    user: req.user!._id,
    group: groupId,
    mode,
    score: correctCount,
    totalQuestions,
    correctCount,
    wrongCount,
    unattemptedCount,
    accuracy,
    timeTaken: timeTaken ?? 0,
    answers: gradedAnswers,
  });

  // Invalidate user's attempts cache
  await deleteCache(`attempts:user:${req.user!._id}`);

  res.status(201).json({ attempt });
}

export async function listAttempts(req: AuthRequest, res: Response) {
  // Try cache first (2 minute TTL)
  const cacheKey = `attempts:user:${req.user!._id}`;
  const cached = await getCache<{ attempts: any[] }>(cacheKey);
  if (cached) {
    res.json(cached);
    return;
  }

  const attempts = await QuizAttempt.find({ user: req.user!._id })
    .populate("group", "title category difficulty")
    .select('group mode score totalQuestions accuracy timeTaken createdAt')
    .sort({ createdAt: -1 })
    .lean();
  
  // Cache for 2 minutes
  await setCache(cacheKey, { attempts }, 120);
  res.json({ attempts });
}

export async function getAttempt(req: AuthRequest, res: Response) {
  const attempt = await QuizAttempt.findById(req.params.id).populate("group", "title category difficulty");
  if (!attempt) {
    res.status(404).json({ message: "Attempt not found" });
    return;
  }
  if (attempt.user.toString() !== req.user!._id.toString() && req.user!.role !== "admin") {
    res.status(403).json({ message: "Forbidden" });
    return;
  }

  const questions = await Question.find({ _id: { $in: attempt.answers.map((a) => a.questionId) } });
  res.json({ attempt, questions });
}

export async function getStats(req: AuthRequest, res: Response) {
  const attempts = await QuizAttempt.find({ user: req.user!._id });
  const totalAttempts = attempts.length;
  const practiceCount = attempts.filter((a) => a.mode === "practice").length;
  const mockCount = attempts.filter((a) => a.mode === "mock").length;
  const bestScore = attempts.reduce((max, a) => Math.max(max, a.accuracy), 0);
  const avgAccuracy =
    totalAttempts > 0 ? Math.round((attempts.reduce((sum, a) => sum + a.accuracy, 0) / totalAttempts) * 100) / 100 : 0;

  res.json({ totalAttempts, practiceCount, mockCount, bestScore, avgAccuracy });
}

export async function getAdminSummary(_req: AuthRequest, res: Response) {
  const attempts = await QuizAttempt.find({});
  const totalAttempts = attempts.length;
  const practiceCount = attempts.filter((a) => a.mode === "practice").length;
  const mockCount = attempts.filter((a) => a.mode === "mock").length;
  const avgAccuracy =
    totalAttempts > 0 ? Math.round((attempts.reduce((sum, a) => sum + a.accuracy, 0) / totalAttempts) * 100) / 100 : 0;

  res.json({ totalAttempts, practiceCount, mockCount, avgAccuracy });
}
