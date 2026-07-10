import { Router } from "express";
import { requestPremium } from "../controllers/premiumController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.post("/request", authenticate, requestPremium);

export default router;
