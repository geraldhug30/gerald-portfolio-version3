import { SignJWT, jwtVerify, type JWTPayload } from "jose";

/**
 * Session tokens for the admin dashboard.
 * Uses `jose` (Web Crypto) so the same code runs in middleware (Edge runtime) and in
 * server actions (Node runtime). The token lives in an httpOnly cookie, so page
 * JavaScript, including any injected script, cannot read it.
 */

export const SESSION_COOKIE = "gh_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set and at least 32 characters long.");
  }
  return new TextEncoder().encode(secret);
}

/** Signs a short-lived HS256 token for the admin user. */
export async function createSessionToken(username: string): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecret());
}

/** Returns the payload for a valid, unexpired admin token, otherwise null (never throws). */
export async function verifySessionToken(token: string | undefined): Promise<JWTPayload | null> {
  if (!token) return null;
  try {
    // Pin the algorithm so a forged token can't downgrade to "none" or another alg.
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ["HS256"] });
    return payload.role === "admin" ? payload : null;
  } catch {
    return null;
  }
}
