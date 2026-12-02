import { dbStore, InventoryItem } from "../config/store";
import { AppError } from "../utils/AppError";

export const inventoryService = {
  async getInventory(messId: string) {
    return dbStore.get("inventory").filter(i => i.messId === messId);
  },

  async addInventoryItem(data: { messId: string; name: string; category: string; quantity: number; unit: string; reorderLevel: number }) {
    const newItem: InventoryItem = {
      id: "inv-" + Date.now(),
      messId: data.messId,
      name: data.name,
      category: data.category,
      quantity: Number(data.quantity),
      unit: data.unit,
      reorderLevel: Number(data.reorderLevel),
      updatedAt: new Date().toISOString()
    };
    dbStore.mutate(state => state.inventory.push(newItem));
    return newItem;
  },

  async updateStock(itemId: string, quantity: number) {
    let updated: InventoryItem | null = null;
    dbStore.mutate(state => {
      const idx = state.inventory.findIndex(i => i.id === itemId);
      if (idx !== -1) {
        state.inventory[idx].quantity = Number(quantity);
        state.inventory[idx].updatedAt = new Date().toISOString();
        updated = state.inventory[idx];

        if (updated.quantity <= updated.reorderLevel) {
          state.notifications.push({
            id: "notif-" + Date.now(),
            messId: updated.messId,
            targetRole: "mess_admin",
            title: `Low Stock Alert: ${updated.name}`,
            message: `${updated.name} has fallen to ${updated.quantity} ${updated.unit} (reorder point: ${updated.reorderLevel} ${updated.unit}).`,
            type: "warning",
            read: false,
            createdAt: new Date().toISOString()
          });
        }
      }
    });
    if (!updated) throw new AppError("Inventory item not found", 404, "NOT_FOUND");
    return updated;
  },

  async updateItem(itemId: string, patch: Partial<InventoryItem>) {
    let updated: InventoryItem | null = null;
    dbStore.mutate(state => {
      const idx = state.inventory.findIndex(i => i.id === itemId);
      if (idx !== -1) {
        state.inventory[idx] = {
          ...state.inventory[idx],
          ...patch,
          quantity: patch.quantity !== undefined ? Number(patch.quantity) : state.inventory[idx].quantity,
          reorderLevel: patch.reorderLevel !== undefined ? Number(patch.reorderLevel) : state.inventory[idx].reorderLevel,
          updatedAt: new Date().toISOString()
        };
        updated = state.inventory[idx];
      }
    });
    if (!updated) throw new AppError("Inventory item not found", 404, "NOT_FOUND");
    return updated;
  },

  async analyzeInventory(messId: string) {
    const items = dbStore.get("inventory").filter(i => i.messId === messId);
    const meals = dbStore.get("meals").filter(m => m.messId === messId && m.status === "published");
    const dishes = dbStore.get("dishes");
    const dishMap = new Map(dishes.map(d => [d.id, d]));

    const ingredientUsageCount: Record<string, { count: number; dishes: Set<string> }> = {};
    for (const meal of meals) {
      for (const item of meal.dishes) {
        const meta = dishMap.get(item.dishId);
        const ingredients = meta?.ingredients || [];
        for (const ing of ingredients) {
          if (!ingredientUsageCount[ing]) {
            ingredientUsageCount[ing] = { count: 0, dishes: new Set() };
          }
          ingredientUsageCount[ing].count += 1;
          ingredientUsageCount[ing].dishes.add(item.dishName);
        }
      }
    }

    const outOfStock = items.filter(i => i.quantity <= 0);
    const lowStock = items.filter(i => i.quantity > 0 && i.quantity <= i.reorderLevel);
    const healthyStock = items.filter(i => i.quantity > i.reorderLevel);

    const upcomingRequirements = Object.entries(ingredientUsageCount)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8)
      .map(([name, info]) => {
        const inv = items.find(i => i.name.toLowerCase() === name.toLowerCase());
        return {
          ingredient: name,
          mealAppearances: info.count,
          sampleDishes: Array.from(info.dishes).slice(0, 3),
          currentQuantity: inv ? inv.quantity : null,
          unit: inv ? inv.unit : "kg",
          status: !inv ? "untracked" : inv.quantity <= 0 ? "out_of_stock" : inv.quantity <= inv.reorderLevel ? "low_stock" : "sufficient"
        };
      });

    const restockSuggestions = [
      ...outOfStock.map(i => ({
        ingredient: i.name,
        urgency: "critical",
        current: `${i.quantity} ${i.unit}`,
        recommendedOrder: `${Math.max(i.reorderLevel * 2, 15)} ${i.unit}`,
        reason: `Out of stock (0 ${i.unit}). Restock immediately to avoid menu disruptions.`
      })),
      ...lowStock.map(i => ({
        ingredient: i.name,
        urgency: "high",
        current: `${i.quantity} ${i.unit}`,
        recommendedOrder: `${Math.max(i.reorderLevel * 2 - i.quantity, 10)} ${i.unit}`,
        reason: `Below reorder threshold of ${i.reorderLevel} ${i.unit}.`
      }))
    ];

    return {
      mode: "rule-based",
      label: "AI Simulation — Demo Mode",
      analyzedAt: new Date().toISOString(),
      summary: `${outOfStock.length} out-of-stock and ${lowStock.length} low-stock ingredients detected across ${items.length} tracked demo items.`,
      counts: {
        total: items.length,
        outOfStock: outOfStock.length,
        lowStock: lowStock.length,
        healthy: healthyStock.length
      },
      outOfStock,
      lowStock,
      upcomingRequirements,
      restockSuggestions
    };
  },

  async deleteInventoryItem(itemId: string) {
    dbStore.mutate(state => {
      state.inventory = state.inventory.filter(i => i.id !== itemId);
    });
    return { success: true };
  }
};
