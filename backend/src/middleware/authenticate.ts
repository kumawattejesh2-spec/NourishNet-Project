import { RequestHandler } from "express";
import { verifyToken } from "../utils/jwt";
import { dbStore } from "../config/store";

export const authenticate: RequestHandler = (req, res, next) => {
  let token = req.cookies?.["nourishnet_session"];
  if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: { message: "Authentication required. Please log in." } });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ success: false, error: { message: "Invalid or expired session. Please log in again." } });
  }

  const user = dbStore.get("users").find(u => u.id === payload.id && u.isActive);
  if (!user) {
    return res.status(401).json({ success: false, error: { message: "Account not found or disabled." } });
  }

  req.user = {
    id: user.id,
    role: user.role,
    messId: user.messId
  };
  next();
};

export const optionalAuthenticate: RequestHandler = (req, _res, next) => {
  const token = req.cookies?.["nourishnet_session"] || (req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization.split(" ")[1] : undefined);
  const payload = token ? verifyToken(token) : null;
  const user = payload && dbStore.get("users").find(u => u.id === payload.id && u.isActive);
  if (user) req.user = { id: user.id, role: user.role, messId: user.messId };
  next();
};
