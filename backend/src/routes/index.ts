import { Router } from "express";
import authRoutes from "./auth.routes";
import publicRoutes from "./public.routes";
import feedbackRoutes from "./feedback.routes";
import menuRoutes from "./menu.routes";
import inventoryRoutes from "./inventory.routes";
import consumptionRoutes from "./consumption.routes";
import recommendationRoutes from "./recommendation.routes";
import analyticsRoutes from "./analytics.routes";
import reportsRoutes from "./reports.routes";
import announcementRoutes from "./announcement.routes";
import notificationRoutes from "./notification.routes";
import adminRoutes from "./admin.routes";
import superRoutes from "./super.routes";

const router = Router();
router.get("/health", (_req, res) =>
  res.json({
    success: true,
    data: { status: "ok", service: "nourishnet-api", timestamp: new Date().toISOString() }
  })
);
router.use("/auth", authRoutes);
router.use("/public", publicRoutes);
router.use("/feedback", feedbackRoutes);
router.use("/menu", menuRoutes);
router.use("/inventory", inventoryRoutes);
router.use("/consumption", consumptionRoutes);
router.use("/recommendations", recommendationRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/reports", reportsRoutes);
router.use("/announcements", announcementRoutes);
router.use("/notifications", notificationRoutes);
router.use("/admin", adminRoutes);
router.use("/super", superRoutes);

export default router;
