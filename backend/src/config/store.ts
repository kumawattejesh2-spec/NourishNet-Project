import fs from "fs";
import path from "path";
import crypto from "crypto";
import { env } from "./env";
import { MealType, UserRole, WasteUnit } from "../types/domain.types";
import { COMMON_DAILY_ITEMS, MEAL_TIMINGS, SEED_DISHES, WEEKLY_MENU_SCHEDULE } from "../data/weeklyMessMenu";

export interface Mess {
  id: string;
  name: string;
  institution: string;
  campus: string;
  city: string;
  timezone: string;
  weatherLat: number;
  weatherLon: number;
  mealTimings: {
    breakfast: string;
    lunch: string;
    snacks: string;
    dinner: string;
  };
  commonDailyItems?: Record<MealType, string[]>;
  createdAt: string;
}

export interface User {
  id: string;
  messId: string;
  name: string;
  email: string;
  studentId?: string;
  course?: string;
  section?: string;
  hostel?: string;
  passwordHash: string;
  salt: string;
  passwordIterations?: number;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}
export type AdminUser = User;

export interface StudentPreference {
  userId: string;
  messId: string;
  isVegetarian: boolean;
  isVegan: boolean;
  isJain: boolean;
  lessSpicy: boolean;
  lessOily: boolean;
  healthyPreference?: boolean;
  preferredDishIds: string[];
  dislikedDishIds: string[];
  favoriteIngredients: string[];
  dislikedIngredients: string[];
  updatedAt: string;
}

export interface Dish {
  id: string;
  name: string;
  category: "main" | "side" | "bread" | "rice" | "dessert" | "breakfast" | "snacks" | "beverage";
  mealCategories: MealType[];
  description: string;
  imageUrl?: string;
  isVegetarian: boolean;
  calories?: number;
  dietaryTags?: string[];
  ingredients?: string[];
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  messId: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  updatedAt: string;
  isDemo?: boolean;
}

export interface MealDishItem {
  dishId: string;
  dishName: string;
  plannedQuantity?: number;
  category: string;
  description?: string;
  imageUrl?: string;
  dietaryTags?: string[];
  isVegetarian?: boolean;
}

export interface Meal {
  id: string;
  messId: string;
  serviceDate: string; // YYYY-MM-DD
  mealType: MealType;
  status: "draft" | "published" | "archived";
  timing?: string;
  dishes: MealDishItem[];
  publishedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface MealFeedback {
  id: string;
  userId?: string;
  userName?: string;
  tasteRating?: number;
  portionRating?: number;
  qualityRating?: number;
  freshnessRating?: number;
  anonymousKeyHash?: string;
  mealId: string;
  serviceDate?: string;
  mealType?: MealType;
  messId: string;
  dishId?: string;
  dishName?: string;
  feedbackScope: "dish" | "overall";
  rating: number; // 1-5
  quickTags?: string[];
  comments?: string;
  isDemo?: boolean;
  createdAt: string;
}

export interface WastageRecord {
  id: string;
  messId: string;
  mealId?: string;
  serviceDate: string;
  mealType: MealType;
  dishName: string;
  preparedQuantity: number;
  consumedQuantity: number;
  remainingQuantity: number;
  discardedQuantity: number;
  wastedQuantity: number;
  wastePercentage: number;
  unit: WasteUnit;
  wastageReason?: string;
  disposalMethod?: "discarded" | "reused" | "donated" | "composted";
  isDemo?: boolean;
  recordedAt: string;
}

export interface WeatherDayForecast {
  date: string;
  tempMaxC: number;
  tempMinC: number;
  weatherCode: number;
  condition: string;
  precipitationProbability: number;
  precipitationMm: number;
}

export interface WeatherSnapshot {
  id: string;
  messId: string;
  city: string;
  latitude: number;
  longitude: number;
  fetchedAt: string;
  source: "open-meteo" | "cached-fallback";
  current: {
    temperatureC: number;
    weatherCode: number;
    condition: string;
    windSpeedKmh: number;
    observedAt: string;
  };
  daily: WeatherDayForecast[];
}

export interface AIAnalysisReport {
  id: string;
  messId: string;
  reportType: "feedback" | "weather" | "waste" | "menu";
  mode: "ai-generated" | "rule-based" | "insufficient-data";
  modelName?: string;
  title: string;
  summary: string;
  sections: Record<string, unknown>;
  generatedAt: string;
}

export interface RecommendationSuggestion {
  id: string;
  text: string;
  reason: string;
  metric?: string;
  targetDish?: string;
}

export interface RecommendationHistory {
  id: string;
  messId: string;
  category: "menu" | "weather" | "waste" | "feedback";
  mealType?: MealType;
  serviceDate: string;
  title: string;
  summary: string;
  dishes?: any[];
  suggestions?: RecommendationSuggestion[];
  score: number;
  explanation: string;
  factors: any[];
  mode: "ai-generated" | "rule-based" | "insufficient-data";
  status: "pending" | "accepted" | "rejected" | "modified" | "published";
  adminNote?: string;
  decidedAt?: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  messId: string;
  title: string;
  content: string;
  priority: "low" | "normal" | "high";
  createdAt: string;
}

export interface SystemNotification {
  id: string;
  messId: string;
  targetRole?: "mess_admin" | "super_admin" | "all";
  title: string;
  message: string;
  type: "info" | "warning" | "alert" | "success";
  read: boolean;
  createdAt: string;
}

export interface DatabaseState {
  messes: Mess[];
  users: User[];
  dishes: Dish[];
  inventory: InventoryItem[];
  meals: Meal[];
  feedback: MealFeedback[];
  preferences: StudentPreference[];
  wastage: WastageRecord[];
  weatherSnapshots: WeatherSnapshot[];
  aiReports: AIAnalysisReport[];
  recommendations: RecommendationHistory[];
  announcements: Announcement[];
  notifications: SystemNotification[];
}

const DB_FILE = path.join(__dirname, "..", "..", "data", "nourishnet_store.json");

function hashPassword(password: string, salt: string, iterations = 310000): string {
  return crypto.pbkdf2Sync(password, salt, iterations, 64, "sha512").toString("hex");
}

export function generateSalt(): string {
  return crypto.randomBytes(16).toString("hex");
}

export function verifyPassword(password: string, hash: string, salt: string, iterations = 1000): boolean {
  const candidate = Buffer.from(hashPassword(password, salt, iterations), "hex");
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

export function createPasswordHash(password: string): { hash: string; salt: string; iterations: number } {
  const salt = generateSalt();
  const iterations = 310000;
  const hash = hashPassword(password, salt, iterations);
  return { hash, salt, iterations };
}

function getDefaultDishes(): Dish[] {
  const now = new Date().toISOString();
  return SEED_DISHES.map(d => ({
    ...d,
    createdAt: now
  }));
}

function buildWeeklyMeals(messId: string, dishes: Dish[]): Meal[] {
  const dishMap = new Map(dishes.map(d => [d.id, d]));
  const now = new Date().toISOString();
  const meals: Meal[] = [];

  for (const day of WEEKLY_MENU_SCHEDULE) {
    (["breakfast", "lunch", "snacks", "dinner"] as MealType[]).forEach(mealType => {
      const dishIds = day.meals[mealType] || [];
      const mealDishes: MealDishItem[] = dishIds
        .map(id => dishMap.get(id))
        .filter((d): d is Dish => Boolean(d))
        .map(d => ({
          dishId: d.id,
          dishName: d.name,
          plannedQuantity: mealType === "snacks" ? 320 : 420,
          category: d.category,
          description: d.description,
          imageUrl: d.imageUrl,
          dietaryTags: d.dietaryTags,
          isVegetarian: d.isVegetarian
        }));

      meals.push({
        id: `meal-${day.date}-${mealType}`,
        messId,
        serviceDate: day.date,
        mealType,
        status: "published",
        timing: MEAL_TIMINGS[mealType],
        dishes: mealDishes,
        publishedAt: now,
        createdAt: now
      });
    });
  }

  return meals;
}

function createDemoUsers(messId: string, now: string): User[] {
  const adminCreds = createPasswordHash("Admin@123456");
  const studentCreds = createPasswordHash("Student@123");
  const superCreds = createPasswordHash("SuperAdmin@123");

  return [
    {
      id: "usr-admin-01",
      messId,
      name: "Chef Rajesh Kumar",
      email: "admin@nourishnet.edu",
      passwordHash: adminCreds.hash,
      salt: adminCreds.salt,
      passwordIterations: adminCreds.iterations,
      role: "mess_admin",
      isActive: true,
      createdAt: now
    },
    {
      id: "usr-student-01",
      messId,
      name: "Aarav Sharma",
      email: "student@nourishnet.edu",
      studentId: "2024BTECH042",
      course: "B.Tech CSE",
      section: "A",
      hostel: "Hostel Aravali",
      passwordHash: studentCreds.hash,
      salt: studentCreds.salt,
      passwordIterations: studentCreds.iterations,
      role: "student",
      isActive: true,
      createdAt: now
    },
    {
      id: "usr-student-02",
      messId,
      name: "Ananya Verma",
      email: "ananya@nourishnet.edu",
      studentId: "2024BTECH089",
      course: "B.Tech ECE",
      section: "B",
      hostel: "Hostel Vindhya",
      passwordHash: studentCreds.hash,
      salt: studentCreds.salt,
      passwordIterations: studentCreds.iterations,
      role: "student",
      isActive: true,
      createdAt: now
    },
    {
      id: "usr-student-03",
      messId,
      name: "Rohan Mehta",
      email: "rohan@nourishnet.edu",
      studentId: "2025MBA014",
      course: "MBA",
      section: "A",
      hostel: "Hostel Nilgiri",
      passwordHash: studentCreds.hash,
      salt: studentCreds.salt,
      passwordIterations: studentCreds.iterations,
      role: "student",
      isActive: true,
      createdAt: now
    },
    {
      id: "usr-super-01",
      messId,
      name: "Dr. Meera Nair",
      email: "superadmin@nourishnet.edu",
      passwordHash: superCreds.hash,
      salt: superCreds.salt,
      passwordIterations: superCreds.iterations,
      role: "super_admin",
      isActive: true,
      createdAt: now
    }
  ];
}

function getInitialState(): DatabaseState {
  const demoMessId = "mess-jklu-01";
  const now = new Date().toISOString();
  const dishes = getDefaultDishes();
  const meals = buildWeeklyMeals(demoMessId, dishes);

  return {
    messes: [
      {
        id: demoMessId,
        name: "JKLU Central Dining Hall",
        institution: "JK Lakshmipat University",
        campus: "Mahapura Campus",
        city: "Jaipur, Rajasthan",
        timezone: "Asia/Kolkata",
        weatherLat: env.MESS_LATITUDE,
        weatherLon: env.MESS_LONGITUDE,
        mealTimings: { ...MEAL_TIMINGS },
        commonDailyItems: { ...COMMON_DAILY_ITEMS },
        createdAt: now
      }
    ],
    users: createDemoUsers(demoMessId, now),
    dishes,
    inventory: [
      { id: "inv-01", messId: demoMessId, name: "Basmati Rice", category: "Grains", quantity: 380, unit: "kg", reorderLevel: 100, updatedAt: now, isDemo: true },
      { id: "inv-02", messId: demoMessId, name: "Toor Dal", category: "Pulses", quantity: 185, unit: "kg", reorderLevel: 50, updatedAt: now, isDemo: true },
      { id: "inv-03", messId: demoMessId, name: "Fresh Paneer", category: "Dairy", quantity: 24, unit: "kg", reorderLevel: 40, updatedAt: now, isDemo: true },
      { id: "inv-04", messId: demoMessId, name: "Wheat Flour", category: "Grains", quantity: 460, unit: "kg", reorderLevel: 150, updatedAt: now, isDemo: true },
      { id: "inv-05", messId: demoMessId, name: "Cooking Oil", category: "Oils", quantity: 78, unit: "L", reorderLevel: 30, updatedAt: now, isDemo: true },
      { id: "inv-06", messId: demoMessId, name: "Milk", category: "Dairy", quantity: 110, unit: "L", reorderLevel: 45, updatedAt: now, isDemo: true },
      { id: "inv-07", messId: demoMessId, name: "Potato", category: "Vegetables", quantity: 240, unit: "kg", reorderLevel: 80, updatedAt: now, isDemo: true },
      { id: "inv-08", messId: demoMessId, name: "Onion", category: "Vegetables", quantity: 210, unit: "kg", reorderLevel: 75, updatedAt: now, isDemo: true },
      { id: "inv-09", messId: demoMessId, name: "Tomato", category: "Vegetables", quantity: 140, unit: "kg", reorderLevel: 60, updatedAt: now, isDemo: true },
      { id: "inv-10", messId: demoMessId, name: "Besan (Gram Flour)", category: "Pulses", quantity: 68, unit: "kg", reorderLevel: 30, updatedAt: now, isDemo: true },
      { id: "inv-11", messId: demoMessId, name: "Kabuli Chana", category: "Pulses", quantity: 55, unit: "kg", reorderLevel: 25, updatedAt: now, isDemo: true },
      { id: "inv-12", messId: demoMessId, name: "Semolina (Suji)", category: "Grains", quantity: 48, unit: "kg", reorderLevel: 20, updatedAt: now, isDemo: true },
      { id: "inv-13", messId: demoMessId, name: "Tamarind", category: "Spices", quantity: 6, unit: "kg", reorderLevel: 12, updatedAt: now, isDemo: true },
      { id: "inv-14", messId: demoMessId, name: "Eggs", category: "Protein", quantity: 360, unit: "pcs", reorderLevel: 120, updatedAt: now, isDemo: true },
      { id: "inv-15", messId: demoMessId, name: "Chicken", category: "Protein", quantity: 35, unit: "kg", reorderLevel: 15, updatedAt: now, isDemo: true },
      { id: "inv-16", messId: demoMessId, name: "Cashew", category: "Dry Fruits", quantity: 0, unit: "kg", reorderLevel: 8, updatedAt: now, isDemo: true }
    ],
    meals,
    preferences: [
      {
        userId: "usr-student-01",
        messId: demoMessId,
        isVegetarian: true,
        isVegan: false,
        isJain: false,
        lessSpicy: true,
        lessOily: true,
        healthyPreference: true,
        preferredDishIds: ["dish-poha", "dish-paneer-toofani", "dish-idli", "dish-daal-palak"],
        dislikedDishIds: [],
        favoriteIngredients: ["Paneer", "Spinach", "Lentils"],
        dislikedIngredients: [],
        updatedAt: now
      }
    ],
    feedback: [
      {
        id: "fb-demo-01",
        userId: "usr-student-01",
        userName: "Aarav Sharma",
        mealId: "meal-2026-11-30-lunch",
        serviceDate: "2026-11-30",
        mealType: "lunch",
        messId: demoMessId,
        dishId: "dish-malai-kofta",
        dishName: "Malai Kofta",
        feedbackScope: "dish",
        rating: 5,
        quickTags: ["Excellent food", "Good taste"],
        comments: "Creamy gravy and soft koftas. Best lunch dish this week!",
        isDemo: true,
        createdAt: "2026-11-30T08:45:00.000Z"
      },
      {
        id: "fb-demo-02",
        userId: "usr-student-02",
        userName: "Ananya Verma",
        mealId: "meal-2026-11-30-snacks",
        serviceDate: "2026-11-30",
        mealType: "snacks",
        messId: demoMessId,
        dishId: "dish-sweet-corn",
        dishName: "Sweet Corn",
        feedbackScope: "dish",
        rating: 4,
        quickTags: ["Good taste"],
        comments: "Light and fresh evening snack, loved the lime seasoning.",
        isDemo: true,
        createdAt: "2026-11-30T12:30:00.000Z"
      },
      {
        id: "fb-demo-03",
        userId: "usr-student-01",
        userName: "Aarav Sharma",
        mealId: "meal-2026-12-01-breakfast",
        serviceDate: "2026-12-01",
        mealType: "breakfast",
        messId: demoMessId,
        dishId: "dish-poha",
        dishName: "Poha",
        feedbackScope: "dish",
        rating: 5,
        quickTags: ["Good taste", "Excellent food"],
        comments: "Hot, fluffy poha with roasted peanuts.",
        isDemo: true,
        createdAt: "2026-12-01T03:30:00.000Z"
      },
      {
        id: "fb-demo-04",
        userId: "usr-student-03",
        userName: "Rohan Mehta",
        mealId: "meal-2026-12-01-dinner",
        serviceDate: "2026-12-01",
        mealType: "dinner",
        messId: demoMessId,
        dishId: "dish-dum-aloo",
        dishName: "Dum Aloo",
        feedbackScope: "dish",
        rating: 2,
        quickTags: ["Too oily", "Too spicy"],
        comments: "Gravy had excess oil and was spicier than usual.",
        isDemo: true,
        createdAt: "2026-12-01T15:10:00.000Z"
      },
      {
        id: "fb-demo-05",
        userId: "usr-student-02",
        userName: "Ananya Verma",
        mealId: "meal-2026-12-02-lunch",
        serviceDate: "2026-12-02",
        mealType: "lunch",
        messId: demoMessId,
        dishId: "dish-pindi-chole",
        dishName: "Pindi Chole",
        feedbackScope: "dish",
        rating: 5,
        quickTags: ["Excellent food", "Good taste"],
        comments: "Authentic Pindi Chole paired great with Puri and Rice Kheer.",
        isDemo: true,
        createdAt: "2026-12-02T08:15:00.000Z"
      },
      {
        id: "fb-demo-06",
        userId: "usr-student-01",
        userName: "Aarav Sharma",
        mealId: "meal-2026-12-02-breakfast",
        serviceDate: "2026-12-02",
        mealType: "breakfast",
        messId: demoMessId,
        dishId: "dish-daal-pakwaan",
        dishName: "Daal Pakwaan",
        feedbackScope: "dish",
        rating: 3,
        quickTags: ["Too oily", "Less quantity"],
        comments: "Tasty dal, but pakwaan was slightly oily and ran out early.",
        isDemo: true,
        createdAt: "2026-12-02T03:45:00.000Z"
      }
    ],
    wastage: [
      {
        id: "wst-demo-01",
        messId: demoMessId,
        mealId: "meal-2026-11-30-lunch",
        serviceDate: "2026-11-30",
        mealType: "lunch",
        dishName: "Rice",
        preparedQuantity: 58,
        consumedQuantity: 51,
        remainingQuantity: 7,
        discardedQuantity: 5.5,
        wastedQuantity: 5.5,
        wastePercentage: 9.5,
        unit: "kg",
        wastageReason: "Students preferred rotis with Malai Kofta over extra rice",
        disposalMethod: "composted",
        isDemo: true,
        recordedAt: "2026-11-30T09:15:00.000Z"
      },
      {
        id: "wst-demo-02",
        messId: demoMessId,
        mealId: "meal-2026-12-01-snacks",
        serviceDate: "2026-12-01",
        mealType: "snacks",
        dishName: "Aloo Pyaz Sandwich",
        preparedQuantity: 36,
        consumedQuantity: 32,
        remainingQuantity: 4,
        discardedQuantity: 3,
        wastedQuantity: 3,
        wastePercentage: 8.3,
        unit: "kg",
        wastageReason: "Afternoon lab schedule reduced High Tea turnout",
        disposalMethod: "donated",
        isDemo: true,
        recordedAt: "2026-12-01T13:00:00.000Z"
      },
      {
        id: "wst-demo-03",
        messId: demoMessId,
        mealId: "meal-2026-12-01-dinner",
        serviceDate: "2026-12-01",
        mealType: "dinner",
        dishName: "Dum Aloo",
        preparedQuantity: 45,
        consumedQuantity: 33,
        remainingQuantity: 12,
        discardedQuantity: 10.5,
        wastedQuantity: 10.5,
        wastePercentage: 23.3,
        unit: "kg",
        wastageReason: "Lower consumption due to excess oil and spice",
        disposalMethod: "discarded",
        isDemo: true,
        recordedAt: "2026-12-01T16:40:00.000Z"
      },
      {
        id: "wst-demo-04",
        messId: demoMessId,
        mealId: "meal-2026-12-02-breakfast",
        serviceDate: "2026-12-02",
        mealType: "breakfast",
        dishName: "Daal Pakwaan",
        preparedQuantity: 40,
        consumedQuantity: 36.5,
        remainingQuantity: 3.5,
        discardedQuantity: 2.5,
        wastedQuantity: 2.5,
        wastePercentage: 6.3,
        unit: "kg",
        wastageReason: "Minor plate leftovers from morning rush",
        disposalMethod: "composted",
        isDemo: true,
        recordedAt: "2026-12-02T04:15:00.000Z"
      }
    ],
    weatherSnapshots: [],
    aiReports: [],
    recommendations: [],
    announcements: [
      {
        id: "ann-01",
        messId: demoMessId,
        title: "Weekly Menu Live: 30 Nov – 06 Dec 2026",
        content: "The complete weekly mess schedule including Common Daily Items and non-veg dinner specials (Wed & Sun) is now published.",
        priority: "high",
        createdAt: now
      },
      {
        id: "ann-02",
        messId: demoMessId,
        title: "Zero-Waste Dining Initiative (Demo)",
        content: "Please take smaller initial portions during dinner service and rate dishes in the Student Portal to help optimize daily prep.",
        priority: "normal",
        createdAt: now
      }
    ],
    notifications: [
      {
        id: "notif-01",
        messId: demoMessId,
        targetRole: "mess_admin",
        title: "Low Stock Alert: Fresh Paneer",
        message: "Fresh Paneer is at 24 kg, below reorder threshold of 40 kg.",
        type: "warning",
        read: false,
        createdAt: now
      },
      {
        id: "notif-02",
        messId: demoMessId,
        targetRole: "mess_admin",
        title: "Out of Stock: Cashew",
        message: "Cashew stock is 0 kg. Restock required before next rich gravy prep.",
        type: "alert",
        read: false,
        createdAt: now
      }
    ]
  };
}

class DatabaseStore {
  private state: DatabaseState;

  constructor() {
    this.ensureDataDir();
    this.state = this.loadState();
    this.syncAdminFromEnv();
  }

  private ensureDataDir() {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private migrateOrUpgradeState(parsed: any): DatabaseState {
    const fresh = getInitialState();
    const primaryMess: Mess = {
      ...fresh.messes[0],
      ...(parsed.messes?.[0] || {}),
      id: "mess-jklu-01",
      mealTimings: { ...MEAL_TIMINGS },
      commonDailyItems: { ...COMMON_DAILY_ITEMS }
    };

    // Preserve existing users (including students, mess_admins, super_admins) and ensure demo accounts exist
    const existingUsers: User[] = Array.isArray(parsed.users) ? parsed.users : [];
    const mergedUsers: User[] = [...existingUsers];
    for (const demoUser of fresh.users) {
      if (!mergedUsers.some(u => u.email.toLowerCase() === demoUser.email.toLowerCase())) {
        mergedUsers.push(demoUser);
      }
    }

    // Check if the exact 30 Nov - 06 Dec 2026 menu is already loaded
    const existingMeals: Meal[] = Array.isArray(parsed.meals) ? parsed.meals : [];
    const hasExactWeekMenu = existingMeals.some(m => m.id === "meal-2026-11-30-breakfast") && existingMeals.some(m => m.id === "meal-2026-12-06-dinner");

    if (!hasExactWeekMenu) {
      // Upgrade legacy generic dataset to exact MESS_MENU.pdf dataset while keeping user accounts
      const upgraded: DatabaseState = {
        ...fresh,
        messes: [primaryMess],
        users: mergedUsers,
        weatherSnapshots: parsed.weatherSnapshots || [],
        aiReports: parsed.aiReports || [],
        recommendations: parsed.recommendations || []
      };
      this.saveState(upgraded);
      return upgraded;
    }

    const state: DatabaseState = {
      messes: parsed.messes?.length ? parsed.messes.map((m: Mess, idx: number) => idx === 0 ? primaryMess : m) : [primaryMess],
      users: mergedUsers,
      dishes: parsed.dishes?.length ? parsed.dishes : fresh.dishes,
      inventory: parsed.inventory?.length ? parsed.inventory : fresh.inventory,
      meals: existingMeals,
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : fresh.feedback,
      preferences: Array.isArray(parsed.preferences) ? parsed.preferences : fresh.preferences,
      wastage: Array.isArray(parsed.wastage) ? parsed.wastage : fresh.wastage,
      weatherSnapshots: parsed.weatherSnapshots || [],
      aiReports: parsed.aiReports || [],
      recommendations: parsed.recommendations || [],
      announcements: parsed.announcements?.length ? parsed.announcements : fresh.announcements,
      notifications: parsed.notifications?.length ? parsed.notifications : fresh.notifications
    };

    this.saveState(state);
    return state;
  }

  private loadState(): DatabaseState {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, "utf8");
        const parsed = JSON.parse(raw);
        return this.migrateOrUpgradeState(parsed);
      }
    } catch (e) {
      console.warn("Failed to parse database store, initializing fresh state:", e);
    }
    const initial = getInitialState();
    this.saveState(initial);
    return initial;
  }

  private syncAdminFromEnv() {
    if (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.trim().length >= 12) {
      const targetEmail = (env.ADMIN_EMAIL || "admin@nourishnet.edu").toLowerCase();
      const existing = this.state.users.find(u => u.email.toLowerCase() === targetEmail);
      const { hash, salt, iterations } = createPasswordHash(env.ADMIN_PASSWORD.trim());
      if (!existing) {
        this.state.users.push({
          id: "usr-admin-env",
          messId: this.state.messes[0]?.id || "mess-jklu-01",
          name: env.ADMIN_NAME || "Chef Rajesh Kumar",
          email: targetEmail,
          passwordHash: hash,
          salt,
          passwordIterations: iterations,
          role: "mess_admin",
          isActive: true,
          createdAt: new Date().toISOString()
        });
        this.saveState(this.state);
      }
    }
  }

  private saveState(state: DatabaseState) {
    try {
      this.ensureDataDir();
      fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), "utf8");
    } catch (e) {
      console.error("Failed to write database store:", e);
    }
  }

  public get<K extends keyof DatabaseState>(key: K): DatabaseState[K] {
    return this.state[key];
  }

  public getPrimaryMessId(): string {
    return this.state.messes[0]?.id || "mess-jklu-01";
  }

  public update<K extends keyof DatabaseState>(key: K, updater: (val: DatabaseState[K]) => DatabaseState[K]): DatabaseState[K] {
    this.state[key] = updater(this.state[key]);
    this.saveState(this.state);
    return this.state[key];
  }

  public mutate(mutator: (state: DatabaseState) => void) {
    mutator(this.state);
    this.saveState(this.state);
  }
}

export const dbStore = new DatabaseStore();
