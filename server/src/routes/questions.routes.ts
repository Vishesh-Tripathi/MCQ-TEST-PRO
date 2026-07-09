import { Router } from "express";
import { checkAnswer, deleteQuestion } from "../controllers/questionController.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/:id/check", authenticate, checkAnswer);
router.delete("/:id", authenticate, authorize("admin"), deleteQuestion);

export default router;
