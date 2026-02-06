import { Router } from "express";
import authController from "./auth.controller";
import rateLimit from "express-rate-limit";

const router: Router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many requests, please try again later.",
});

router.post("/register", authController.register);
router.post("/login", authLimiter, authController.login);

export default router;
