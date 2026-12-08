import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";

/**
 * Best-effort client IP for rate limiting.
 * Only trust X-Forwarded-For when deployed behind a proxy you control (Vercel, Nginx);
 * the first entry is the original client.
 */
export function getClientIp(): string {
  const h = headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}

/**
 * PRIVACY: we never store raw IPs. A salted SHA-256 hash still lets you spot repeat
 * senders in the database without keeping personal data in readable form.
 */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
