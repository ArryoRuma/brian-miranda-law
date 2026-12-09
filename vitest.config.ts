import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: { "~~": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    // Keep nested working copies from running their tests against this checkout.
    include: ["tests/**/*.test.ts"],
  },
});
