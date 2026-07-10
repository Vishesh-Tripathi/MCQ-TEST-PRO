import type { Request, Response } from "express";
import { User, type IUser } from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { sendOtpEmail } from "../utils/mailer.js";
import { OTP_TTL_MS, compareOtp, generateOtp, hashOtp } from "../utils/otp.js";
import type { AuthRequest } from "../middleware/auth.js";

function sanitizeUser(user: IUser) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, isPremium: user.isPremium };
}

async function issueOtp(user: IUser) {
  const otp = generateOtp();
  user.otpCode = await hashOtp(otp);
  user.otpExpiresAt = new Date(Date.now() + OTP_TTL_MS);
  await user.save();
  await sendOtpEmail(user.email, otp);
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

  const normalizedEmail = String(email).toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing?.isVerified) {
    res.status(409).json({ message: "Email is already registered" });
    return;
  }

  const user =
    existing ?? new User({ name, email: normalizedEmail, password });
  if (existing) {
    existing.name = name;
    existing.password = password;
  }
  await issueOtp(user);

  res.status(201).json({ message: "OTP sent to your email. Please verify to complete registration.", email: user.email });
}

export async function verifyOtp(req: Request, res: Response) {
  const { email, otp } = req.body ?? {};
  if (!email || !otp) {
    res.status(400).json({ message: "email and otp are required" });
    return;
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select("+otpCode +otpExpiresAt");
  if (!user || !user.otpCode || !user.otpExpiresAt) {
    res.status(400).json({ message: "No pending verification for this email" });
    return;
  }
  if (user.otpExpiresAt.getTime() < Date.now()) {
    res.status(400).json({ message: "OTP has expired. Please request a new one." });
    return;
  }
  if (!(await compareOtp(String(otp), user.otpCode))) {
    res.status(400).json({ message: "Invalid OTP" });
    return;
  }

  user.isVerified = true;
  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const token = generateToken(user._id.toString());
  res.json({ token, user: sanitizeUser(user) });
}

export async function resendOtp(req: Request, res: Response) {
  const { email } = req.body ?? {};
  if (!email) {
    res.status(400).json({ message: "email is required" });
    return;
  }

  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user) {
    res.status(404).json({ message: "No account found for this email" });
    return;
  }
  if (user.isVerified) {
    res.status(409).json({ message: "Email is already verified" });
    return;
  }

  await issueOtp(user);
  res.json({ message: "OTP resent to your email" });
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
  if (!user.isVerified) {
    res.status(403).json({ message: "Please verify your email before logging in" });
    return;
  }

  const token = generateToken(user._id.toString());
  res.json({ token, user: sanitizeUser(user) });
}

export async function me(req: AuthRequest, res: Response) {
  res.json({ user: sanitizeUser(req.user!) });
}

export async function searchUsers(req: AuthRequest, res: Response) {
  const { search } = req.query;
  const filter: Record<string, unknown> = {};
  if (search) {
    const regex = { $regex: String(search), $options: "i" };
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const users = await User.find(filter).sort({ createdAt: -1 }).limit(20);
  res.json({ users: users.map(sanitizeUser) });
}

export async function setUserPremium(req: AuthRequest, res: Response) {
  const { isPremium } = req.body ?? {};
  const user = await User.findByIdAndUpdate(req.params.id, { isPremium: Boolean(isPremium) }, { new: true });
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json({ user: sanitizeUser(user) });
}
