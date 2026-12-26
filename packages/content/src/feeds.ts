import type { PostSummary } from "./types.ts";

export type FeedSite = {
  siteUrl: string;
  title: string;
  description: string;
  language?: string;
};

export type SitemapEntry = {
  path: string;
  lastmod?: string;
};

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function absoluteUrl(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/$/, "");
  if (path === "" || path === "/") {
    return `${base}/`;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function rfc822Date(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00.000Z`).toUTCString();
}

function published<T extends { draft: boolean }>(posts: readonly T[]): T[] {
  return posts.filter((post) => !post.draft);
}

export function rssXml(
  posts: readonly Pick<
    PostSummary,
    "slug" | "title" | "description" | "date" | "draft"
  >[],
  site: FeedSite,
): string {
  const language = site.language ?? "pt-BR";
  const items = published(posts)
    .map((post) => {
      const url = absoluteUrl(site.siteUrl, `/posts/${post.slug}`);
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${rfc822Date(post.date)}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${escapeXml(absoluteUrl(site.siteUrl, "/"))}</link>
    <description>${escapeXml(site.description)}</description>
    <language>${escapeXml(language)}</language>
${items}
  </channel>
</rss>
`;
}

export function contentSitemapEntries(
  posts: readonly Pick<PostSummary, "slug" | "tags" | "date" | "draft">[],
): SitemapEntry[] {
  const visible = published(posts);
  const tags = [...new Set(visible.flatMap((post) => post.tags))].toSorted(
    (left, right) => left.localeCompare(right),
  );

  return [
    ...visible.map((post) => ({
      path: `/posts/${post.slug}`,
      lastmod: post.date,
    })),
    ...tags.map((tag) => ({ path: `/tags/${tag}` })),
  ];
}

export function sitemapXml(
  entries: readonly SitemapEntry[],
  siteUrl: string,
): string {
  const urls = entries
    .map((entry) => {
      const loc = `    <loc>${escapeXml(absoluteUrl(siteUrl, entry.path))}</loc>`;
      const lastmod =
        entry.lastmod === undefined
          ? ""
          : `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`;
      return `  <url>\n${loc}${lastmod}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
