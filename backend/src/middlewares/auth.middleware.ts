import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { UserRole } from "../../../shared/types.js";
const JWT_SECRET = process.env.JWT_SECRET || "chave_secreta_book_store_2026";
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}
/**
* Middleware que intercepta o cabeçalho Authorization: Bearer <token> e
valida a assinatura JWT.
*/
export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers["authorization"];

  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid/expired token" });
    }

    req.user = decoded as NonNullable<AuthenticatedRequest["user"]>;
    next();
  });
};
/**
 * Middleware para restrição de rotas com base no papel (RBAC).
 */
export const requireRole = (requiredRole: UserRole) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== requiredRole) {
      return res
        .status(403)
        .json({ message: "Forbidden: insufficient permissions" });
    }
    next();
  };
};