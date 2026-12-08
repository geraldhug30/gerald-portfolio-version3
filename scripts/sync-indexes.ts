/**
 * Safe index management for production (where autoIndex is off).
 *
 *   npm run db:indexes                      → dry run: show what would be created or dropped
 *   npm run db:indexes:apply                → create missing indexes only (never drops)
 *   npm run db:indexes:apply -- --allow-drop → full sync, also drops indexes not in the schema
 *
 * See docs/MIGRATIONS.md for the full workflow.
 */
import { config } from "dotenv";
import mongoose from "mongoose";
import { Message } from "@/models/Message";

config({ path: ".env.local" });
config();

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set (looked in .env.local and .env).");

  const apply = process.argv.includes("--apply");
  const allowDrop = process.argv.includes("--allow-drop");

  await mongoose.connect(uri, { autoIndex: false });
  const diff = await Message.diffIndexes();

  console.log("Collection: messages");
  console.log("  To create:", diff.toCreate.length ? diff.toCreate : "none");
  console.log("  To drop:  ", diff.toDrop.length ? diff.toDrop : "none");

  if (!apply) {
    console.log("\nDry run only. Re-run with --apply to create missing indexes.");
  } else if (allowDrop) {
    const dropped = await Message.syncIndexes();
    console.log("\nSynced. Dropped:", dropped.length ? dropped : "none");
  } else {
    await Message.createIndexes();
    console.log("\nMissing indexes created. Nothing was dropped.");
  }

  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
