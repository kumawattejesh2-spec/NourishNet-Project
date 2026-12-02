import { Router } from "express";
import { login, logout, getCurrentUser, register } from "../controllers/auth.controller";
import { authenticate } from "../middleware/authenticate";
import { authRateLimiter } from "../middleware/rateLimiter";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Primary admin authentication routes
router.post("/login", authRateLimiter, asyncHandler(login));
router.post("/register", authRateLimiter, asyncHandler(register));
router.post("/logout", asyncHandler(logout));
router.get("/me", authenticate, asyncHandler(getCurrentUser));

// Spec-aligned aliases: /api/auth/admin/*
router.post("/admin/login", authRateLimiter, asyncHandler(login));
router.post("/admin/logout", asyncHandler(logout));
router.get("/admin/me", authenticate, asyncHandler(getCurrentUser));

export default router;
