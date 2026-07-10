import { Router } from "express";
import { checkAnswer, deleteQuestion } from "../controllers/questionController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.post("/:id/check", authenticate, checkAnswer);
router.delete("/:id", authenticate, deleteQuestion);

export default router;
