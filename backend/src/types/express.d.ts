import "express";
import { UserRole } from "./domain.types";
declare module "express-serve-static-core" {
  interface Request {
    user?: { id: string; role: UserRole; messId?: string };
  }
}
