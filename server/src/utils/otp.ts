import bcrypt from "bcrypt";

export const OTP_TTL_MS = 10 * 60 * 1000;

export function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function hashOtp(otp: string): Promise<string> {
  return bcrypt.hash(otp, 10);
}

export function compareOtp(candidate: string, hash: string): Promise<boolean> {
  return bcrypt.compare(candidate, hash);
}
