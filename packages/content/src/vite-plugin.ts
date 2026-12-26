import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  contentSitemapEntries,
  rssXml,
  sitemapXml,
  type FeedSite,
} from "./feeds.ts";
import {
  defaultPostsDirectory,
  loadCatalogFromDirectory,
  loadPostsFromDirectory,
} from "./files.ts";

export const publishedPostsVirtualId = "virtual:blog-published-posts";
export const publishedMdxVirtualId = "virtual:blog-published-mdx";

const resolvedPostsId = `\0${publishedPostsVirtualId}`;
const resolvedMdxId = `\0${publishedMdxVirtualId}`;

export type BlogContentPluginOptions = {
  site?: FeedSite;
  extraSitemapPaths?: readonly string[];
};

type MiddlewareServer = {
  middlewares: {
    use: (
      handler: (
        request: { url?: string },
        response: {
          setHeader: (name: string, value: string) => void;
          end: (body: string) => void;
        },
        next: () => void,
      ) => void,
    ) => void;
  };
};

function publishedPosts() {
  return loadCatalogFromDirectory(defaultPostsDirectory()).listPublishedPosts();
}

function feedDocuments(site: FeedSite, extraSitemapPaths: readonly string[]) {
  const posts = publishedPosts();
  return {
    rss: rssXml(posts, site),
    sitemap: sitemapXml(
      [
        ...extraSitemapPaths.map((path) => ({ path })),
        ...contentSitemapEntries(posts),
      ],
      site.siteUrl,
    ),
  };
}

function writeFeedFiles(directory: string, site: FeedSite, extraSitemapPaths: readonly string[]) {
  const feeds = feedDocuments(site, extraSitemapPaths);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "rss.xml"), feeds.rss);
  writeFileSync(join(directory, "sitemap.xml"), feeds.sitemap);
}

export function blogContentPlugin(options: BlogContentPluginOptions = {}) {
  let root = ".";
  let command: "build" | "serve" = "serve";
  const extraSitemapPaths = options.extraSitemapPaths ?? ["/", "/about"];

  return {
    name: "blog-published-posts",
    enforce: "pre" as const,
    configResolved(config: { root: string; command: "build" | "serve" }) {
      root = config.root;
      command = config.command;
    },
    buildStart() {
      if (!options.site || command !== "build") {
        return;
      }

      writeFeedFiles(join(root, "public"), options.site, extraSitemapPaths);
    },
    configureServer(server: MiddlewareServer) {
      const site = options.site;
      if (!site) {
        return;
      }

      server.middlewares.use((request, response, next) => {
        const path = request.url?.split("?")[0];
        if (path !== "/rss.xml" && path !== "/sitemap.xml") {
          next();
          return;
        }

        const feeds = feedDocuments(site, extraSitemapPaths);
        if (path === "/rss.xml") {
          response.setHeader(
            "Content-Type",
            "application/rss+xml; charset=utf-8",
          );
          response.end(feeds.rss);
          return;
        }

        response.setHeader("Content-Type", "application/xml; charset=utf-8");
        response.end(feeds.sitemap);
      });
    },
    generateBundle(this: {
      emitFile: (file: {
        type: "asset";
        fileName: string;
        source: string;
      }) => void;
    }) {
      if (!options.site) {
        return;
      }

      const feeds = feedDocuments(options.site, extraSitemapPaths);
      this.emitFile({ type: "asset", fileName: "rss.xml", source: feeds.rss });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: feeds.sitemap,
      });
    },
    resolveId(id: string) {
      if (id === publishedPostsVirtualId) {
        return resolvedPostsId;
      }
      if (id === publishedMdxVirtualId) {
        return resolvedMdxId;
      }
    },
    load(id: string) {
      if (id === resolvedPostsId) {
        const posts = loadPostsFromDirectory(defaultPostsDirectory()).filter(
          (post) => !post.draft,
        );

        return `export const bundledPosts = ${JSON.stringify(posts)};`;
      }

      if (id !== resolvedMdxId) {
        return;
      }

      const directory = defaultPostsDirectory();
      const posts = loadPostsFromDirectory(directory).filter((post) => !post.draft);
      const imports = posts.map(
        (post, index) =>
          `import Content${index} from ${JSON.stringify(join(directory, `${post.slug}.mdx`))};`,
      );
      const entries = posts.map(
        (post, index) => `  ${JSON.stringify(post.slug)}: Content${index}`,
      );

      return `${imports.join("\n")}
export const publishedMdx = {
${entries.join(",\n")}
};
`;
    },
  };
}
