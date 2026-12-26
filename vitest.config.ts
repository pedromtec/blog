import {
  rehypeBlogPlugins,
  remarkBlogPlugins,
} from "./packages/content/src/mdx.ts";
import { blogContentPlugin } from "./packages/content/src/vite-plugin.ts";
import mdx from "@mdx-js/rollup";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        providerImportSource: "@mdx-js/react",
        remarkPlugins: remarkBlogPlugins(),
        rehypePlugins: [...rehypeBlogPlugins(), rehypeSlug, rehypeKatex],
      }),
    },
    blogContentPlugin(),
  ],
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
