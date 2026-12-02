export type UserRole = "student" | "mess_admin" | "super_admin";
export type MealType = "breakfast" | "lunch" | "snacks" | "dinner";
export type WasteUnit = "kg" | "g" | "portions" | "L";
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
