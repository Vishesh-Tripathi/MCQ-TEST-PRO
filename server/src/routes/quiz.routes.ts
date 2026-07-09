import { Router } from "express";
import { submitAttempt, listAttempts, getAttempt, getStats, getAdminSummary } from "../controllers/quizController.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);
router.post("/submit", submitAttempt);
router.get("/attempts", listAttempts);
router.get("/attempts/:id", getAttempt);
router.get("/stats", getStats);
router.get("/admin/summary", authorize("admin"), getAdminSummary);

export default router;
