import { loadPrerenderParams } from "@blog/content/prerender";
import { blogContentPlugin } from "@blog/content/vite-plugin";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  ssr: {
    noExternal: ["@blog/content"],
  },
  optimizeDeps: {
    exclude: ["@blog/content"],
  },
  plugins: [
    blogContentPlugin(),
    tanstackStart({
      // Start 1.170 lists dynamic routes via `pages`. Route-level
      // prerenderParams is not released yet; this is the same contract.
      pages: loadPrerenderParams(),
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
      },
    }),
    viteReact(),
  ],
});
