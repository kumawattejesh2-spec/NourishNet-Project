import { dbStore, Meal, Dish, MealDishItem } from "../config/store";
import { AppError } from "../utils/AppError";
import { MealType } from "../types/domain.types";
import { feedbackService } from "./feedback.service";

import { MEAL_TIMINGS, COMMON_DAILY_ITEMS, WEEKLY_MENU_SCHEDULE } from "../data/weeklyMessMenu";

const DEFAULT_TIMINGS: Record<MealType, string> = { ...MEAL_TIMINGS };

const MEAL_ORDER: Record<string, number> = { breakfast: 0, lunch: 1, snacks: 2, dinner: 3 };

function enrichMeals(meals: Meal[], dishCatalog: Dish[], dishRatings: Record<string, { averageRating: number; count: number }>) {
  const byId = new Map(dishCatalog.map(d => [d.id, d]));
  const byName = new Map(dishCatalog.map(d => [d.name.toLowerCase(), d]));

  return meals
    .map(m => ({
      ...m,
      dishes: m.dishes.map(item => {
        const meta = byId.get(item.dishId) || byName.get(item.dishName.toLowerCase());
        const ratingStats = dishRatings[item.dishName];
        return {
          ...item,
          description: item.description || meta?.description || "",
          imageUrl: item.imageUrl || meta?.imageUrl || "",
          dietaryTags: item.dietaryTags || meta?.dietaryTags || [],
          isVegetarian: item.isVegetarian ?? meta?.isVegetarian ?? true,
          calories: meta?.calories,
          averageRating: ratingStats?.averageRating ?? null,
          ratingCount: ratingStats?.count ?? 0
        };
      })
    }))
    .sort((a, b) => a.serviceDate.localeCompare(b.serviceDate) || (MEAL_ORDER[a.mealType] ?? 9) - (MEAL_ORDER[b.mealType] ?? 9));
}

export const menuService = {
  async getTodayMenu(messId: string, includeDrafts = false) {
    const today = new Date().toISOString().split("T")[0];
    const allMeals = dbStore.get("meals").filter(m => m.messId === messId && (includeDrafts || m.status === "published"));
    let meals = allMeals.filter(m => m.serviceDate === today);

    // Fallback to matching day-of-week in the active weekly schedule if current date is outside Nov 30 - Dec 6, 2026
    if (meals.length === 0) {
      const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const todayDayName = dayNames[new Date().getDay()];
      const matchedDay = WEEKLY_MENU_SCHEDULE.find(d => d.dayName === todayDayName) || WEEKLY_MENU_SCHEDULE[0];
      meals = allMeals.filter(m => m.serviceDate === matchedDay.date);
    }

    const dishes = dbStore.get("dishes");
    const summary = await feedbackService.getPublicFeedbackSummary(messId);
    return enrichMeals(meals, dishes, summary.dishRatings);
  },

  getCommonDailyItems(messId: string) {
    const mess = dbStore.get("messes").find(m => m.id === messId);
    return {
      commonDailyItems: mess?.commonDailyItems || COMMON_DAILY_ITEMS,
      mealTimings: mess?.mealTimings || MEAL_TIMINGS
    };
  },

  async getWeeklyMenu(messId: string, includeDrafts = false) {
    const meals = dbStore
      .get("meals")
      .filter(m => m.messId === messId && (includeDrafts || m.status === "published"));
    const dishes = dbStore.get("dishes");
    const summary = await feedbackService.getPublicFeedbackSummary(messId);
    return enrichMeals(meals, dishes, summary.dishRatings);
  },

  async getAllDishes() {
    return dbStore.get("dishes");
  },

  async createDish(data: {
    name: string;
    category: Dish["category"];
    mealCategories?: MealType[];
    description?: string;
    imageUrl?: string;
    isVegetarian?: boolean;
    calories?: number;
    dietaryTags?: string[];
  }) {
    if (!data.name || !data.name.trim()) throw new AppError("Dish name is required", 400, "INVALID_DISH");
    const existing = dbStore.get("dishes").find(d => d.name.toLowerCase() === data.name.trim().toLowerCase());
    if (existing) throw new AppError("A dish with this name already exists in the catalog", 409, "DISH_EXISTS");

    const newDish: Dish = {
      id: `dish-${Date.now()}`,
      name: data.name.trim(),
      category: data.category || "main",
      mealCategories: data.mealCategories?.length ? data.mealCategories : ["lunch", "dinner"],
      description: data.description?.trim() || "Prepared fresh in the campus kitchen.",
      imageUrl: data.imageUrl?.trim() || undefined,
      isVegetarian: data.isVegetarian !== false,
      calories: data.calories ? Number(data.calories) : undefined,
      dietaryTags: data.dietaryTags || ["Vegetarian"],
      createdAt: new Date().toISOString()
    };

    dbStore.mutate(state => {
      state.dishes.push(newDish);
    });
    return newDish;
  },

  async updateDish(dishId: string, patch: Partial<Dish>) {
    let updated: Dish | null = null;
    dbStore.mutate(state => {
      const idx = state.dishes.findIndex(d => d.id === dishId);
      if (idx !== -1) {
        state.dishes[idx] = { ...state.dishes[idx], ...patch };
        updated = state.dishes[idx];
      }
    });
    if (!updated) throw new AppError("Dish not found", 404, "NOT_FOUND");
    return updated;
  },

  async deleteDish(dishId: string) {
    const exists = dbStore.get("dishes").some(d => d.id === dishId);
    if (!exists) throw new AppError("Dish not found", 404, "NOT_FOUND");
    dbStore.mutate(state => {
      state.dishes = state.dishes.filter(d => d.id !== dishId);
    });
    return { deleted: true };
  },

  async createMeal(data: {
    messId: string;
    serviceDate: string;
    mealType: MealType;
    status?: "draft" | "published";
    timing?: string;
    dishes: MealDishItem[];
  }) {
    if (!data.dishes || data.dishes.length === 0) {
      throw new AppError("Please select at least one dish for this meal", 400, "NO_DISHES");
    }

    const meals = dbStore.get("meals");
    const existing = meals.find(
      m => m.messId === data.messId && m.serviceDate === data.serviceDate && m.mealType === data.mealType
    );

    const status = data.status || "published";
    const now = new Date().toISOString();

    if (existing) {
      // Update existing slot cleanly so admins can iterate on a day's meal
      return this.updateMeal(existing.id, {
        timing: data.timing || existing.timing || DEFAULT_TIMINGS[data.mealType],
        dishes: data.dishes,
        status,
        publishedAt: status === "published" ? now : existing.publishedAt
      }, data.messId);
    }

    const newMeal: Meal = {
      id: `meal-${data.serviceDate}-${data.mealType}-${Date.now()}`,
      messId: data.messId,
      serviceDate: data.serviceDate,
      mealType: data.mealType,
      status,
      timing: data.timing || DEFAULT_TIMINGS[data.mealType],
      dishes: data.dishes,
      publishedAt: status === "published" ? now : undefined,
      createdAt: now,
      updatedAt: now
    };

    dbStore.mutate(state => {
      state.meals.push(newMeal);
      if (status === "published") {
        state.notifications.unshift({
          id: `notif-${Date.now()}`,
          messId: data.messId,
          targetRole: "all",
          title: `${data.mealType.toUpperCase()} Menu Published`,
          message: `${data.mealType} menu for ${data.serviceDate} published with ${data.dishes.length} dishes.`,
          type: "info",
          read: false,
          createdAt: now
        });
      }
    });

    return newMeal;
  },

  async updateMeal(mealId: string, data: Partial<Meal>, messId?: string) {
    let updatedMeal: Meal | null = null;
    const now = new Date().toISOString();
    let newlyPublished = false;
    dbStore.mutate(state => {
      const idx = state.meals.findIndex(m => m.id === mealId && (!messId || m.messId === messId));
      if (idx !== -1) {
        const nextStatus = data.status || state.meals[idx].status;
        newlyPublished = state.meals[idx].status !== "published" && nextStatus === "published";
        state.meals[idx] = {
          ...state.meals[idx],
          ...data,
          status: nextStatus,
          publishedAt: nextStatus === "published" ? state.meals[idx].publishedAt || now : state.meals[idx].publishedAt,
          updatedAt: now
        };
        updatedMeal = state.meals[idx];
        if (newlyPublished) state.notifications.unshift({ id: `notif-${Date.now()}`, messId: state.meals[idx].messId, targetRole: "all", title: `${state.meals[idx].mealType.toUpperCase()} Menu Published`, message: `${state.meals[idx].mealType} menu for ${state.meals[idx].serviceDate} was approved and published.`, type: "info", read: false, createdAt: now });
      }
    });
    if (!updatedMeal) throw new AppError("Meal not found", 404, "NOT_FOUND");
    return updatedMeal;
  },

  async deleteMeal(mealId: string, messId?: string) {
    const exists = dbStore.get("meals").some(m => m.id === mealId && (!messId || m.messId === messId));
    if (!exists) throw new AppError("Meal not found", 404, "NOT_FOUND");
    dbStore.mutate(state => {
      state.meals = state.meals.filter(m => m.id !== mealId || (messId && m.messId !== messId));
    });
    return { success: true };
  }
};
