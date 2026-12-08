#!/usr/bin/env node
/**
 * Generates the bcrypt hash for ADMIN_PASSWORD_HASH.
 * Prompts for the password (instead of taking it as an argument) so it doesn't land
 * in your shell history. Output has "$" escaped as "\$" because Next.js expands "$" in .env files.
 */
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question("New dashboard password (min 12 characters): ");
rl.close();

if (!password || password.length < 12) {
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
console.log("\nAdd this line to .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH=${hash.replace(/\$/g, "\\$")}`);
