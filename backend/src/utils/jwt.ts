import crypto from "crypto";
import { env } from "../config/env";
import { UserRole } from "../types/domain.types";

const SECRET = env.JWT_SECRET;

export interface TokenPayload {
  id: string;
  role: UserRole;
  messId: string;
  email: string;
  name: string;
  exp: number;
}

export function signToken(user: {
  id: string;
  role: UserRole;
  messId: string;
  email: string;
  name: string;
}): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
  const payload = Buffer.from(JSON.stringify({ ...user, exp })).toString("base64url");
  const signature = crypto.createHmac("sha256", SECRET).update(`${header}.${payload}`).digest("base64url");
  return `${header}.${payload}.${signature}`;
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const [header, payload, signature] = token.split(".");
    if (!header || !payload || !signature) return null;
    const expectedSig = crypto.createHmac("sha256", SECRET).update(`${header}.${payload}`).digest("base64url");
    if (signature !== expectedSig) return null;
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as TokenPayload;
    if (!["student", "mess_admin", "super_admin"].includes(decoded.role)) return null;
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}
