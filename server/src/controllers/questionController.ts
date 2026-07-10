import type { Response } from "express";
import { Question } from "../models/Question.js";
import { QuestionGroup } from "../models/QuestionGroup.js";
import type { AuthRequest } from "../middleware/auth.js";
import { canManageGroup, canViewGroup } from "../utils/permissions.js";

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const MAX_RANGE_SPAN = 100;

export async function getQuizQuestions(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group || !canViewGroup(req.user, group)) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }

  // Sorted by _id for a stable order, so a chosen range (e.g. 51-100) means
  // the same set of questions every time instead of an arbitrary DB order.
  const all = await Question.find({ groupId: req.params.id }).sort({ _id: 1 });

  const { start, end, count } = req.query;
  let picked: typeof all;

  if (start !== undefined && end !== undefined) {
    const s = Math.max(1, Math.floor(Number(start)) || 1);
    let e = Math.min(all.length, Math.floor(Number(end)) || all.length);
    if (e < s) {
      res.status(400).json({ message: "Range end must not be before range start" });
      return;
    }
    e = Math.min(e, s + MAX_RANGE_SPAN - 1);
    picked = shuffle(all.slice(s - 1, e));
  } else {
    const n = Math.min(Math.max(Number(count) || 10, 1), MAX_RANGE_SPAN);
    picked = shuffle(all).slice(0, n);
  }

  const sanitized = picked.map((q) => ({
    _id: q._id,
    topic: q.topic,
    difficultyLevel: q.difficultyLevel,
    questionText: q.questionText,
    choices: q.choices,
  }));
  res.json({ questions: sanitized });
}

export async function getAdminQuestions(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group || !canManageGroup(req.user!, group)) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  const questions = await Question.find({ groupId: req.params.id }).sort({ _id: -1 });
  res.json({ questions });
}

export async function checkAnswer(req: AuthRequest, res: Response) {
  const { selectedAnswer } = req.body ?? {};
  const question = await Question.findById(req.params.id);
  if (!question) {
    res.status(404).json({ message: "Question not found" });
    return;
  }
  const group = await QuestionGroup.findById(question.groupId);
  if (!group || !canViewGroup(req.user, group)) {
    res.status(404).json({ message: "Question not found" });
    return;
  }
  const isCorrect = Number(selectedAnswer) === question.correctAnswer;
  res.json({ isCorrect, correctAnswer: question.correctAnswer, explanation: question.explanation ?? "" });
}

export async function deleteQuestion(req: AuthRequest, res: Response) {
  const question = await Question.findById(req.params.id);
  if (!question) {
    res.status(404).json({ message: "Question not found" });
    return;
  }
  const group = await QuestionGroup.findById(question.groupId);
  if (!group || !canManageGroup(req.user!, group)) {
    res.status(404).json({ message: "Question not found" });
    return;
  }
  await question.deleteOne();
  await QuestionGroup.findByIdAndUpdate(question.groupId, { $inc: { totalQuestions: -1 } });
  res.json({ message: "Question deleted" });
}
