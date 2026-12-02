import { Router } from "express";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";
import { asyncHandler } from "../utils/asyncHandler";
import {
  getSuperOverview,
  listAllUsers,
  createUser,
  toggleUserStatus,
  updateUserRole,
  listAllMesses,
  createMess,
  getSystemSettings,
  updateSystemSettings
} from "../controllers/super.controller";

const router = Router();

router.use(authenticate, authorize("super_admin"));

router.get("/overview", asyncHandler(getSuperOverview));
router.get("/users", asyncHandler(listAllUsers));
router.post("/users", asyncHandler(createUser));
router.put("/users/:id/toggle", asyncHandler(toggleUserStatus));
router.put("/users/:id/role", asyncHandler(updateUserRole));
router.get("/messes", asyncHandler(listAllMesses));
router.post("/messes", asyncHandler(createMess));
router.get("/settings", asyncHandler(getSystemSettings));
router.put("/settings", asyncHandler(updateSystemSettings));

export default router;
