import { dbStore, verifyPassword, createPasswordHash, User } from "../config/store";
import { signToken } from "../utils/jwt";
import { AppError } from "../utils/AppError";

function publicUser(user: User) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    messId: user.messId,
    studentId: user.studentId,
    course: user.course,
    section: user.section,
    hostel: user.hostel
  };
}

export const authService = {
  async login(email: string, pass: string) {
    const user = dbStore.get("users").find(u => u.email.toLowerCase() === email.toLowerCase() && u.isActive);
    if (!user || !verifyPassword(pass, user.passwordHash, user.salt, user.passwordIterations || 1000)) throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
    const token = signToken({ id: user.id, role: user.role, messId: user.messId, email: user.email, name: user.name });
    return { token, user: publicUser(user) };
  },
  async registerStudent(data: { name: string; email: string; password: string; studentId?: string; course?: string; hostel?: string }) {
    const existing = dbStore.get("users").find(u => u.email.toLowerCase() === data.email.toLowerCase());
    if (existing) throw new AppError("An account with this email already exists", 409, "EMAIL_EXISTS");
    const { hash, salt, iterations } = createPasswordHash(data.password);
    const newUser: User = {
      id: `usr-student-${Date.now()}`,
      messId: dbStore.getPrimaryMessId(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      studentId: data.studentId?.trim() || `2026STU${Math.floor(100 + Math.random() * 900)}`,
      course: data.course?.trim() || "B.Tech",
      hostel: data.hostel?.trim() || "Hostel Aravali",
      passwordHash: hash,
      salt,
      passwordIterations: iterations,
      role: "student",
      isActive: true,
      createdAt: new Date().toISOString()
    };
    dbStore.mutate(state => {
      state.users.push(newUser);
    });
    const token = signToken({ id: newUser.id, role: newUser.role, messId: newUser.messId, email: newUser.email, name: newUser.name });
    return { token, user: publicUser(newUser) };
  },
  async getCurrentUser(userId: string) {
    const user = dbStore.get("users").find(u => u.id === userId);
    if (!user) throw new AppError("User not found", 404, "NOT_FOUND");
    return publicUser(user);
  }
};
