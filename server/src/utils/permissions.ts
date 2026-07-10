import type { IUser } from "../models/User.js";
import type { IQuestionGroup } from "../models/QuestionGroup.js";

export function canManageGroup(user: IUser, group: IQuestionGroup): boolean {
  return user.role === "admin" || group.createdBy.toString() === user._id.toString();
}

export function canViewGroup(user: IUser | undefined, group: IQuestionGroup): boolean {
  if (!group.isPrivate) return true;
  return Boolean(user && canManageGroup(user, group));
}
