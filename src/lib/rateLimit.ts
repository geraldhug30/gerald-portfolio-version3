/**
 * Minimal in-memory sliding-window rate limiter.
 * Good enough for a single server or a low-traffic portfolio. On multi-instance or
 * serverless hosting each instance has its own memory, so swap in a shared store
 * (e.g. Redis / Upstash) if abuse becomes a problem.
 */
const buckets = new Map<string, number[]>();

/** Returns true if the action is allowed, false if `key` exceeded `limit` hits within `windowMs`. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    buckets.set(key, recent);
    return false;
  }

  recent.push(now);
  buckets.set(key, recent);

  // Occasional cleanup so the map can't grow without bound.
  if (buckets.size > 5000) {
    for (const [k, hits] of buckets) {
      if (hits.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return true;
}
