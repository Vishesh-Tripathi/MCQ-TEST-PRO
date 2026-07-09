import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { User } from "../models/User.js";

function parseArgs() {
  const [, , email, password, name] = process.argv;
  if (!email || !password) {
    console.error("Usage: npm run create-admin -- <email> <password> [name]");
    process.exit(1);
  }
  if (password.length < 6) {
    console.error("Password must be at least 6 characters.");
    process.exit(1);
  }
  return { email: email.toLowerCase(), password, name: name || "Admin" };
}

async function main() {
  const { email, password, name } = parseArgs();
  await connectDB();

  const existing = await User.findOne({ email }).select("+password");
  if (existing) {
    existing.role = "admin";
    existing.password = password;
    await existing.save();
    console.log(`Promoted existing user to admin and reset password: ${email}`);
  } else {
    await User.create({ name, email, password, role: "admin" });
    console.log(`Created new admin user: ${email}`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Failed to create admin:", err);
  process.exit(1);
});
