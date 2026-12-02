import { Request, Response } from "express";
import { dbStore, createPasswordHash, User, Mess } from "../config/store";
import { AppError } from "../utils/AppError";
import { MEAL_TIMINGS, COMMON_DAILY_ITEMS } from "../data/weeklyMessMenu";

function sanitizeUser(u: User) {
  return {
    id: u.id,
    messId: u.messId,
    name: u.name,
    email: u.email,
    role: u.role,
    studentId: u.studentId,
    course: u.course,
    section: u.section,
    hostel: u.hostel,
    isActive: u.isActive,
    createdAt: u.createdAt
  };
}

export async function getSuperOverview(_req: Request, res: Response) {
  const users = dbStore.get("users");
  const messes = dbStore.get("messes");
  const feedback = dbStore.get("feedback");
  const wastage = dbStore.get("wastage");
  const inventory = dbStore.get("inventory");
  const meals = dbStore.get("meals");

  const studentsCount = users.filter(u => u.role === "student").length;
  const adminsCount = users.filter(u => u.role === "mess_admin").length;
  const superAdminsCount = users.filter(u => u.role === "super_admin").length;
  const activeUsersCount = users.filter(u => u.isActive).length;

  const avgRating = feedback.length
    ? Number((feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(2))
    : 0;
  const totalWasteKg = Number(wastage.reduce((sum, w) => sum + (w.discardedQuantity || 0), 0).toFixed(1));
  const lowStockCount = inventory.filter(i => i.quantity <= i.reorderLevel).length;
  const publishedMealsCount = meals.filter(m => m.status === "published").length;

  res.json({
    success: true,
    data: {
      stats: {
        totalUsers: users.length,
        activeUsers: activeUsersCount,
        studentsCount,
        adminsCount,
        superAdminsCount,
        totalMesses: messes.length,
        totalFeedback: feedback.length,
        avgRating,
        totalWasteKg,
        lowStockCount,
        publishedMealsCount
      },
      messes,
      recentFeedback: feedback.slice(-5).reverse(),
      demoMode: true
    }
  });
}

export async function listAllUsers(_req: Request, res: Response) {
  const users = dbStore.get("users").map(sanitizeUser);
  res.json({ success: true, data: { users } });
}

export async function createUser(req: Request, res: Response) {
  const { name, email, password, role, messId, studentId, course, hostel } = req.body;
  if (!name || !email || !password || !role) {
    throw new AppError("Name, email, password, and role are required", 400, "INVALID_USER");
  }
  const existing = dbStore.get("users").find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (existing) {
    throw new AppError("User with this email already exists", 409, "USER_EXISTS");
  }
  const { hash, salt, iterations } = createPasswordHash(String(password));
  const newUser: User = {
    id: `usr-${role}-${Date.now()}`,
    messId: messId || dbStore.getPrimaryMessId(),
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    role,
    studentId,
    course,
    hostel,
    passwordHash: hash,
    salt,
    passwordIterations: iterations,
    isActive: true,
    createdAt: new Date().toISOString()
  };
  dbStore.mutate(state => {
    state.users.push(newUser);
  });
  res.status(201).json({ success: true, data: { user: sanitizeUser(newUser) } });
}

export async function toggleUserStatus(req: Request, res: Response) {
  const { id } = req.params;
  let updated: User | null = null;
  dbStore.mutate(state => {
    const idx = state.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      state.users[idx].isActive = !state.users[idx].isActive;
      updated = state.users[idx];
    }
  });
  if (!updated) throw new AppError("User not found", 404, "NOT_FOUND");
  res.json({ success: true, data: { user: sanitizeUser(updated) } });
}

export async function updateUserRole(req: Request, res: Response) {
  const { id } = req.params;
  const { role } = req.body;
  if (!["student", "mess_admin", "super_admin"].includes(role)) {
    throw new AppError("Invalid role", 400, "INVALID_ROLE");
  }
  let updated: User | null = null;
  dbStore.mutate(state => {
    const idx = state.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      state.users[idx].role = role;
      updated = state.users[idx];
    }
  });
  if (!updated) throw new AppError("User not found", 404, "NOT_FOUND");
  res.json({ success: true, data: { user: sanitizeUser(updated) } });
}

export async function listAllMesses(_req: Request, res: Response) {
  const messes = dbStore.get("messes");
  res.json({ success: true, data: { messes } });
}

export async function createMess(req: Request, res: Response) {
  const { name, institution, campus, city } = req.body;
  if (!name || !String(name).trim()) {
    throw new AppError("Mess facility name is required", 400, "INVALID_MESS");
  }
  const newMess: Mess = {
    id: `mess-${Date.now()}`,
    name: String(name).trim(),
    institution: String(institution || "JK Lakshmipat University").trim(),
    campus: String(campus || "Main Campus").trim(),
    city: String(city || "Jaipur, Rajasthan").trim(),
    timezone: "Asia/Kolkata",
    weatherLat: 26.9124,
    weatherLon: 75.7873,
    mealTimings: { ...MEAL_TIMINGS },
    commonDailyItems: { ...COMMON_DAILY_ITEMS },
    createdAt: new Date().toISOString()
  };
  dbStore.mutate(state => {
    state.messes.push(newMess);
  });
  res.status(201).json({ success: true, data: { mess: newMess } });
}

export async function getSystemSettings(_req: Request, res: Response) {
  const mess = dbStore.get("messes")[0];
  res.json({
    success: true,
    data: {
      demoMode: true,
      aiMode: "Simulated Local Rule-Based Engine (Demo Mode)",
      activeMenuRange: "30 Nov 2026 – 06 Dec 2026",
      institution: mess?.institution || "JK Lakshmipat University",
      defaultCity: mess?.city || "Jaipur, Rajasthan",
      mealTimings: mess?.mealTimings || MEAL_TIMINGS
    }
  });
}

export async function updateSystemSettings(req: Request, res: Response) {
  const { institution, defaultCity, mealTimings } = req.body;
  dbStore.mutate(state => {
    if (state.messes[0]) {
      if (institution) state.messes[0].institution = String(institution).trim();
      if (defaultCity) state.messes[0].city = String(defaultCity).trim();
      if (mealTimings) state.messes[0].mealTimings = { ...state.messes[0].mealTimings, ...mealTimings };
    }
  });
  res.json({ success: true, data: { message: "System settings updated" } });
}
