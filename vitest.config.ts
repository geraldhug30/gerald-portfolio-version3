import path from "node:path";
import { defineConfig } from "vitest/config";

/** Unit tests for pure server logic (sanitizing + validation). */
export default defineConfig({
  test: { environment: "node", include: ["tests/**/*.test.ts"] },
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
