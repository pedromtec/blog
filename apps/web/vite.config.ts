import { rehypeBlogPlugins, remarkBlogPlugins } from "@blog/content/mdx";
import { loadPrerenderParams } from "@blog/content/prerender";
import { blogContentPlugin } from "@blog/content/vite-plugin";
import { feedSite } from "./src/lib/site.ts";
import mdx from "@mdx-js/rollup";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { defineConfig } from "vite";

function publicBase() {
  const raw = process.env.BASE_PATH?.trim() || "/";
  if (raw === "/") {
    return "/";
  }

  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

const mdxPlugin = {
  enforce: "pre" as const,
  ...mdx({
    providerImportSource: "@mdx-js/react",
    remarkPlugins: remarkBlogPlugins(),
    rehypePlugins: [
      ...rehypeBlogPlugins(),
      rehypeSlug,
      rehypeKatex,
      [
        rehypePrettyCode,
        {
          keepBackground: false,
          theme: {
            light: "github-light",
            dark: "github-dark",
          },
        },
      ],
    ],
  }),
};

export default defineConfig({
  base: publicBase(),
  resolve: { tsconfigPaths: true },
  ssr: {
    noExternal: ["@blog/content", "@blog/ui"],
  },
  optimizeDeps: {
    exclude: ["@blog/content"],
  },
  plugins: [
    mdxPlugin,
    blogContentPlugin({ site: feedSite }),
    tanstackStart({
      // Start 1.170 lists dynamic routes via `pages`. Route-level
      // prerenderParams is not released yet; this is the same contract.
      pages: loadPrerenderParams(),
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        filter: (page) => !page.path.endsWith(".xml"),
      },
    }),
    viteReact({
      include: /\.(jsx|js|mdx|md|tsx|ts)$/,
    }),
  ],
});
