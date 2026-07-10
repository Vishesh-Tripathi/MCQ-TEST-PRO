import { Router } from "express";
import {
  listGroups,
  listMyGroups,
  getGroup,
  createGroup,
  updateGroup,
  deleteGroup,
  uploadQuestions,
} from "../controllers/groupController.js";
import { getQuizQuestions, getAdminQuestions } from "../controllers/questionController.js";
import { authenticate, optionalAuth } from "../middleware/auth.js";
import { uploadExcel } from "../middleware/upload.js";

const router = Router();

router.get("/", listGroups);
router.get("/mine", authenticate, listMyGroups);
router.get("/:id", optionalAuth, getGroup);
router.post("/", authenticate, createGroup);
router.put("/:id", authenticate, updateGroup);
router.delete("/:id", authenticate, deleteGroup);
router.post("/:id/upload", authenticate, uploadExcel.single("file"), uploadQuestions);
router.get("/:id/questions", authenticate, getQuizQuestions);
router.get("/:id/questions/admin", authenticate, getAdminQuestions);

export default router;
