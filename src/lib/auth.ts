import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

const COOKIE_NAME = "cawn_session";
const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || "cawn-leather-local-dev-secret-change-in-prod",
);

export type UserRole = "ADMIN" | "UNVERIFIED_BUYER" | "VERIFIED_PARTNER";

export interface SessionPayload {
  userId: string;
  email: string;
  fullName: string;
  companyName: string;
  role: UserRole;
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      fullName: String(payload.fullName),
      companyName: String(payload.companyName),
      role: payload.role as UserRole,
    };
  } catch {
    return null;
  }
}

/** Guard for authenticated Buyer Portal routes */
export async function requireUser(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

/** Strict RBAC guard for Screen 1 (/admin/*) and Admin Server Actions */
export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin/analytics");
  if (session.role !== "ADMIN") redirect("/portal");
  return session;
}
