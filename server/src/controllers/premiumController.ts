import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.js";
import { sendPremiumRequestEmail } from "../utils/mailer.js";

export async function requestPremium(req: AuthRequest, res: Response) {
  if (req.user!.isPremium) {
    res.status(409).json({ message: "You already have premium access" });
    return;
  }

  const { message } = req.body ?? {};
  await sendPremiumRequestEmail(req.user!, String(message ?? "").trim());
  res.json({ message: "Request sent. We'll be in touch by email once it's reviewed." });
}
