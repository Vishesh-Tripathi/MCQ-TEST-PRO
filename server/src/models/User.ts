import { Schema, model, type Document, type Types } from "mongoose";
import bcrypt from "bcrypt";

export type UserRole = "admin" | "user";

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isPremium: boolean;
  isVerified: boolean;
  otpCode?: string;
  otpExpiresAt?: Date;
  createdAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ["admin", "user"], default: "user" },
  isPremium: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false },
  otpCode: { type: String, select: false },
  otpExpiresAt: { type: Date, select: false },
  createdAt: { type: Date, default: Date.now },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

export const User = model<IUser>("User", userSchema);
