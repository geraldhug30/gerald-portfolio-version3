import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "./auth";

/** Reads and verifies the session cookie for the current request. */
export async function getSession() {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
}

/**
 * Guard for admin-only pages AND server actions. Middleware already protects
 * /dashboard, but server actions are callable by POST, so each one re-checks here.
 */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}
