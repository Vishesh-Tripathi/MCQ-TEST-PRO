import type { Request, Response } from "express";
import { User, type IUser } from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import type { AuthRequest } from "../middleware/auth.js";

function sanitizeUser(user: IUser) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, isPremium: user.isPremium };
}

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) {
    res.status(400).json({ message: "name, email and password are required" });
    return;
  }
  if (String(password).length < 6) {
    res.status(400).json({ message: "Password must be at least 6 characters" });
    return;
  }

  const existing = await User.findOne({ email: String(email).toLowerCase() });
  if (existing) {
    res.status(409).json({ message: "Email is already registered" });
    return;
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id.toString());
  res.status(201).json({ token, user: sanitizeUser(user) });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ message: "email and password are required" });
    return;
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }

  const token = generateToken(user._id.toString());
  res.json({ token, user: sanitizeUser(user) });
}

export async function me(req: AuthRequest, res: Response) {
  res.json({ user: sanitizeUser(req.user!) });
}
