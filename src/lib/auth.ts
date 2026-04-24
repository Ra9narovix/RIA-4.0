import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export type AuthTokenPayload = {
  userId: string;
  email: string;
  role: "ADMIN" | "USER";
};

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is missing");
  return secret;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
  } catch {
    return null;
  }
}

export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}

export function requireAuth(request: Request): AuthTokenPayload {
  const token = getTokenFromRequest(request);
  if (!token) {
    throw new Error("Missing Bearer token");
  }
  const payload = verifyAuthToken(token);
  if (!payload) {
    throw new Error("Invalid or expired token");
  }
  return payload;
}

export function requireAdmin(request: Request): AuthTokenPayload {
  const payload = requireAuth(request);
  if (payload.role !== "ADMIN") {
    throw new Error("Admin access required");
  }
  return payload;
}
