import type { Request, Response } from "express";
import { QuestionGroup } from "../models/QuestionGroup.js";
import { Question } from "../models/Question.js";
import { parseExcelBuffer } from "../utils/excelParser.js";
import type { AuthRequest } from "../middleware/auth.js";

export async function listGroups(req: Request, res: Response) {
  const { search, category, difficulty } = req.query;
  const filter: Record<string, unknown> = {};
  if (search) filter.title = { $regex: String(search), $options: "i" };
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;

  const groups = await QuestionGroup.find(filter).sort({ createdAt: -1 });
  res.json({ groups });
}

export async function getGroup(req: Request, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  res.json({ group });
}

export async function createGroup(req: AuthRequest, res: Response) {
  const { title, description, thumbnail, category, difficulty } = req.body ?? {};
  if (!title || !category) {
    res.status(400).json({ message: "title and category are required" });
    return;
  }

  const group = await QuestionGroup.create({
    title,
    description,
    thumbnail,
    category,
    difficulty,
    createdBy: req.user!._id,
  });
  res.status(201).json({ group });
}

export async function updateGroup(req: AuthRequest, res: Response) {
  const { title, description, thumbnail, category, difficulty } = req.body ?? {};
  const group = await QuestionGroup.findByIdAndUpdate(
    req.params.id,
    { title, description, thumbnail, category, difficulty },
    { new: true, runValidators: true }
  );
  if (!group) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  res.json({ group });
}

export async function deleteGroup(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findByIdAndDelete(req.params.id);
  if (!group) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  await Question.deleteMany({ groupId: group._id });
  res.json({ message: "Question group deleted" });
}

export async function uploadQuestions(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  if (!req.file) {
    res.status(400).json({ message: "No file uploaded" });
    return;
  }

  const { valid, errors } = parseExcelBuffer(req.file.buffer);

  if (valid.length > 0) {
    const docs = valid.map((q) => ({ ...q, groupId: group._id }));
    await Question.insertMany(docs);
    group.totalQuestions += valid.length;
    await group.save();
  }

  res.json({ inserted: valid.length, skipped: errors.length, errors });
}
