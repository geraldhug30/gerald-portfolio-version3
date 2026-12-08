"use server";

import bcrypt from "bcryptjs";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, createSessionToken } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { getClientIp } from "@/lib/request";
import { sanitizeText } from "@/lib/sanitize";

export type LoginState = { error?: string };

/** Constant-time string comparison (hashing first makes the lengths equal). */
function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Single-admin login. Credentials come from environment variables, the password is
 * stored only as a bcrypt hash, and a successful login sets a signed httpOnly cookie.
 */
export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  // BRUTE FORCE: 5 attempts per IP per 15 minutes.
  const ip = getClientIp();
  if (!rateLimit(`login:${ip}`, 5, 15 * 60 * 1000)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }

  const username = sanitizeText(formData.get("username"), { maxLength: 64 });
  const rawPassword = formData.get("password");
  const password = typeof rawPassword === "string" ? rawPassword.slice(0, 128) : "";

  const expectedUser = process.env.ADMIN_USERNAME;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedUser || !passwordHash) {
    return { error: "Login is not configured on the server. See README → Environment." };
  }

  // Always run bcrypt, even for a wrong username, so response timing doesn't reveal which part failed.
  const passwordOk = await bcrypt.compare(password, passwordHash);
  const userOk = safeEqual(username, expectedUser);
  if (!passwordOk || !userOk) {
    return { error: "Invalid username or password." }; // deliberately vague
  }

  cookies().set(SESSION_COOKIE, await createSessionToken(username), {
    httpOnly: true, // not readable from JavaScript
    secure: process.env.NODE_ENV === "production", // HTTPS only in production
    sameSite: "strict", // not sent on cross-site requests (CSRF protection)
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  redirect("/dashboard");
}

/** Clears the session cookie and returns to the login page. */
export async function logoutAction(): Promise<void> {
  cookies().delete(SESSION_COOKIE);
  redirect("/login");
}
