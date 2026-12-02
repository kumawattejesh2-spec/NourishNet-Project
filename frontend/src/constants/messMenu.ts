export type MealType = "breakfast" | "lunch" | "snacks" | "dinner";

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  snacks: "High Tea",
  dinner: "Dinner"
};

export const MEAL_TIMINGS: Record<MealType, string> = {
  breakfast: "08:00 AM – 09:00 AM",
  lunch: "12:00 PM – 02:00 PM",
  snacks: "05:00 PM – 06:00 PM",
  dinner: "08:00 PM – 10:00 PM"
};

export const COMMON_DAILY_ITEMS: Record<MealType, string[]> = {
  breakfast: [
    "White Bread",
    "Butter",
    "Mixed Fruit",
    "Jam",
    "Cornflakes",
    "Hot Milk",
    "Tea",
    "Coffee Powder",
    "Bournvita",
    "Seasonal Fruits"
  ],
  lunch: [
    "Salad (Cucumber, Carrot, Onion)",
    "Lemon Slice",
    "Fryums/Papad",
    "Roti/Puri",
    "Pickle"
  ],
  snacks: [
    "Tea",
    "Coffee",
    "Milk",
    "Ketchup/Chutney"
  ],
  dinner: [
    "Onion",
    "Lemon Slice",
    "Fryums/Papad",
    "Roti/Puri/Paratha",
    "Achar"
  ]
};

export const QUICK_FEEDBACK_TAGS = [
  "Too spicy",
  "Too oily",
  "Good taste",
  "Less quantity",
  "Too repetitive",
  "Excellent food"
] as const;

export const DEMO_ACCOUNTS = {
  student: { email: "student@nourishnet.edu", password: "Student@123", label: "Aarav Sharma (Student)" },
  mess_admin: { email: "admin@nourishnet.edu", password: "Admin@123456", label: "Chef Rajesh Kumar (Mess Admin)" },
  super_admin: { email: "superadmin@nourishnet.edu", password: "SuperAdmin@123", label: "Dr. Meera Nair (Super Admin)" }
} as const;
