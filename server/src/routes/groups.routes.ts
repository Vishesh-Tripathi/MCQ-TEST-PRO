import { Router } from "express";
import {
  listGroups,
  getGroup,
  createGroup,
  updateGroup,
  deleteGroup,
  uploadQuestions,
} from "../controllers/groupController.js";
import { getQuizQuestions, getAdminQuestions } from "../controllers/questionController.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { uploadExcel } from "../middleware/upload.js";

const router = Router();

router.get("/", listGroups);
router.get("/:id", getGroup);
router.post("/", authenticate, authorize("admin"), createGroup);
router.put("/:id", authenticate, authorize("admin"), updateGroup);
router.delete("/:id", authenticate, authorize("admin"), deleteGroup);
router.post("/:id/upload", authenticate, authorize("admin"), uploadExcel.single("file"), uploadQuestions);
router.get("/:id/questions", authenticate, getQuizQuestions);
router.get("/:id/questions/admin", authenticate, authorize("admin"), getAdminQuestions);

export default router;
