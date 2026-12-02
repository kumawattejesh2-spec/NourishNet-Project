import { Request, Response } from "express";
import { menuService } from "../services/menu.service";
import { dbStore } from "../config/store";

function resolveMessId(req: Request): string {
  return req.user?.messId || (req.query.messId as string) || dbStore.getPrimaryMessId();
}

export async function getTodayMenu(req: Request, res: Response) {
  const messId = resolveMessId(req);
  const meals = await menuService.getTodayMenu(messId, false);
  const meta = menuService.getCommonDailyItems(messId);
  res.json({ success: true, data: { meals, ...meta } });
}

export async function getWeeklyMenu(req: Request, res: Response) {
  const messId = resolveMessId(req);
  const meals = await menuService.getWeeklyMenu(messId, false);
  const meta = menuService.getCommonDailyItems(messId);
  res.json({ success: true, data: { meals, ...meta } });
}

export async function getAdminMenu(req: Request, res: Response) {
  const meals = await menuService.getWeeklyMenu(resolveMessId(req), true);
  res.json({ success: true, data: { meals } });
}

export async function getAllDishes(_req: Request, res: Response) {
  const dishes = await menuService.getAllDishes();
  res.json({ success: true, data: { dishes } });
}

export async function createDish(req: Request, res: Response) {
  const dish = await menuService.createDish(req.body);
  res.status(201).json({ success: true, data: { dish } });
}

export async function updateDish(req: Request, res: Response) {
  const dish = await menuService.updateDish(req.params.id, req.body);
  res.json({ success: true, data: { dish } });
}

export async function deleteDish(req: Request, res: Response) {
  const result = await menuService.deleteDish(req.params.id);
  res.json({ success: true, data: result });
}

export async function createMeal(req: Request, res: Response) {
  const messId = req.user?.messId || req.body.messId || dbStore.getPrimaryMessId();
  const { serviceDate, mealType, status, timing, dishes } = req.body;
  const meal = await menuService.createMeal({ messId, serviceDate, mealType, status, timing, dishes });
  res.status(201).json({ success: true, data: { meal } });
}

export async function updateMeal(req: Request, res: Response) {
  const meal = await menuService.updateMeal(req.params.id, req.body);
  res.json({ success: true, data: { meal } });
}

export async function deleteMeal(req: Request, res: Response) {
  await menuService.deleteMeal(req.params.id);
  res.json({ success: true, data: { message: "Meal deleted successfully" } });
}
