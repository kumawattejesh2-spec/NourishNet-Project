import { Request, Response } from "express";
import { authService } from "../services/auth.service";

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: { message: "Email and password are required" } });
  }
  const result = await authService.login(String(email), String(password));
  res.cookie("nourishnet_session", result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  return res.json({ success: true, data: result });
}

export async function register(req: Request, res: Response) {
  const { name, email, password, studentId, course, hostel } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: { message: "Name, email and password are required" } });
  }
  const result = await authService.registerStudent({ name, email, password, studentId, course, hostel });
  res.cookie("nourishnet_session", result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  return res.status(201).json({ success: true, data: result });
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie("nourishnet_session");
  return res.json({ success: true, data: { message: "Logged out successfully" } });
}

export async function getCurrentUser(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ success: false, error: { message: "Not authenticated" } });
  }
  const user = await authService.getCurrentUser(req.user.id);
  return res.json({ success: true, data: { user } });
}
