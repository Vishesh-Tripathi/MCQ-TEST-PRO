import { Router } from "express";
import { register, login, me, verifyOtp, resendOtp, searchUsers, setUserPremium } from "../controllers/authController.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", login);
router.get("/me", authenticate, me);
router.get("/users", authenticate, authorize("admin"), searchUsers);
router.patch("/users/:id/premium", authenticate, authorize("admin"), setUserPremium);

export default router;
