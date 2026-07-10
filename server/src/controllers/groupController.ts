import type { Response } from "express";
import { QuestionGroup } from "../models/QuestionGroup.js";
import { Question } from "../models/Question.js";
import { parseExcelBuffer } from "../utils/excelParser.js";
import type { AuthRequest } from "../middleware/auth.js";
import { canManageGroup, canViewGroup } from "../utils/permissions.js";
import { getCache, setCache, deleteCache, deleteCachePattern, generateCacheKey } from "../utils/cache.js";

export async function listGroups(req: AuthRequest, res: Response) {
  const { search, category, difficulty } = req.query;
  const filter: Record<string, unknown> = { isPrivate: { $ne: true } };
  if (search) filter.title = { $regex: String(search), $options: "i" };
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;

  // Try cache first (5 minute TTL)
  const cacheKey = generateCacheKey('groups:public', { search, category, difficulty });
  const cached = await getCache<{ groups: any[] }>(cacheKey);
  if (cached) {
    res.json(cached);
    return;
  }

  const groups = await QuestionGroup.find(filter)
    .select('title description thumbnail category difficulty totalQuestions createdAt')
    .sort({ createdAt: -1 })
    .lean();
  
  // Cache for 5 minutes
  await setCache(cacheKey, { groups }, 300);
  res.json({ groups });
}

export async function listMyGroups(req: AuthRequest, res: Response) {
  // Try cache first (3 minute TTL)
  const cacheKey = `groups:user:${req.user!._id}`;
  const cached = await getCache<{ groups: any[] }>(cacheKey);
  if (cached) {
    res.json(cached);
    return;
  }

  const groups = await QuestionGroup.find({ createdBy: req.user!._id })
    .select('title description thumbnail category difficulty totalQuestions isPrivate createdAt')
    .sort({ createdAt: -1 })
    .lean();
  
  // Cache for 3 minutes
  await setCache(cacheKey, { groups }, 180);
  res.json({ groups });
}

export async function getGroup(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group || !canViewGroup(req.user, group)) {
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
  if (req.user!.role !== "admin" && !req.user!.isPremium) {
    res.status(403).json({ message: "Upgrade to Premium to create your own quiz groups." });
    return;
  }

  const group = await QuestionGroup.create({
    title,
    description,
    thumbnail,
    category,
    difficulty,
    createdBy: req.user!._id,
    isPrivate: req.user!.role !== "admin",
  });
  
  // Invalidate group list caches
  await deleteCachePattern('groups:public:*');
  await deleteCache(`groups:user:${req.user!._id}`);
  
  res.status(201).json({ group });
}

export async function updateGroup(req: AuthRequest, res: Response) {
  const existing = await QuestionGroup.findById(req.params.id);
  if (!existing || !canManageGroup(req.user!, existing)) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }

  const { title, description, thumbnail, category, difficulty } = req.body ?? {};
  existing.set({ title, description, thumbnail, category, difficulty });
  await existing.save();
  
  // Invalidate group caches
  await deleteCachePattern('groups:public:*');
  await deleteCache(`groups:user:${req.user!._id}`);
  await deleteCache(`group:${req.params.id}`);
  
  res.json({ group: existing });
}

export async function deleteGroup(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group || !canManageGroup(req.user!, group)) {
    res.status(404).json({ message: "Question group not found" });
    return;
  }
  await group.deleteOne();
  await Question.deleteMany({ groupId: group._id });
  
  // Invalidate group caches
  await deleteCachePattern('groups:public:*');
  await deleteCache(`groups:user:${req.user!._id}`);
  await deleteCache(`group:${req.params.id}`);
  
  res.json({ message: "Question group deleted" });
}

export async function uploadQuestions(req: AuthRequest, res: Response) {
  const group = await QuestionGroup.findById(req.params.id);
  if (!group || !canManageGroup(req.user!, group)) {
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
