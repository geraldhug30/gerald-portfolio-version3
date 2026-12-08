import "server-only";
import mongoose from "mongoose";

/**
 * MongoDB connection helper.
 * Next.js hot-reloads modules in development and reuses warm serverless instances in
 * production, so the connection is cached on `globalThis` to avoid opening a new pool
 * on every request.
 */

// SECURITY: strips "$" operators from query filters built from user input (NoSQL injection guard).
mongoose.set("sanitizeFilter", true);
mongoose.set("strictQuery", true);

type MongooseCache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

const globalForMongoose = globalThis as unknown as { _mongoose?: MongooseCache };
const cache: MongooseCache = globalForMongoose._mongoose ?? { conn: null, promise: null };
globalForMongoose._mongoose = cache;

/** Returns a shared, connected Mongoose instance. Throws if MONGODB_URI is missing. */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local.");

  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false, // fail fast instead of queueing queries while disconnected
    serverSelectionTimeoutMS: 8000,
    // Build indexes automatically in development only. In production, indexes are
    // created deliberately with `npm run db:indexes:apply` (see docs/MIGRATIONS.md).
    autoIndex: process.env.NODE_ENV !== "production",
  });

  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null; // allow the next request to retry
    throw error;
  }
  return cache.conn;
}
