import { blogContentPlugin } from "./packages/content/src/vite-plugin.ts";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [blogContentPlugin()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: [
      "packages/**/*.test.ts",
      "packages/**/*.test.tsx",
      "apps/**/*.test.ts",
      "apps/**/*.test.tsx",
    ],
  },
});
