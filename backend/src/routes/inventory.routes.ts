import { Router } from "express";
import { getInventory, addInventoryItem, updateInventoryItem, updateStock, deleteInventoryItem, getInventoryAIAnalysis } from "../controllers/inventory.controller";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";

const router = Router();
router.use(authenticate, authorize("mess_admin"));
router.get("/", getInventory);
router.get("/ai-analysis", getInventoryAIAnalysis);
router.post("/ai-analysis", getInventoryAIAnalysis);
router.post("/", addInventoryItem);
router.put("/:id", updateInventoryItem);
router.put("/:id/stock", updateStock);
router.delete("/:id", deleteInventoryItem);

export default router;
