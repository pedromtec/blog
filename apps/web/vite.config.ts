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
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    viteReact(),
  ],
});
