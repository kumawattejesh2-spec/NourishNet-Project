import { Request, Response } from "express";
import { inventoryService } from "../services/inventory.service";
import { dbStore } from "../config/store";

export async function getInventory(req: Request, res: Response) {
  const messId = req.user?.messId || (req.query.messId as string) || dbStore.getPrimaryMessId();
  const items = await inventoryService.getInventory(messId);
  res.json({ success: true, data: { items } });
}

export async function addInventoryItem(req: Request, res: Response) {
  const messId = req.user?.messId || req.body.messId || dbStore.getPrimaryMessId();
  const { name, category, quantity, unit, reorderLevel } = req.body;
  const item = await inventoryService.addInventoryItem({ messId, name, category, quantity, unit, reorderLevel });
  res.json({ success: true, data: { item } });
}

export async function updateInventoryItem(req: Request, res: Response) {
  const { id } = req.params;
  const item = await inventoryService.updateItem(id, req.body);
  res.json({ success: true, data: { item } });
}

export async function updateStock(req: Request, res: Response) {
  const { id } = req.params;
  const { quantity } = req.body;
  const item = await inventoryService.updateStock(id, quantity);
  res.json({ success: true, data: { item } });
}

export async function getInventoryAIAnalysis(req: Request, res: Response) {
  const messId = req.user?.messId || (req.query.messId as string) || dbStore.getPrimaryMessId();
  const analysis = await inventoryService.analyzeInventory(messId);
  res.json({ success: true, data: { analysis } });
}

export async function deleteInventoryItem(req: Request, res: Response) {
  const { id } = req.params;
  await inventoryService.deleteInventoryItem(id);
  res.json({ success: true, data: { message: "Item deleted" } });
}
