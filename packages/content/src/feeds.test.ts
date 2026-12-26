import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  contentSitemapEntries,
  escapeXml,
  rssXml,
  sitemapXml,
  rfc822Date,
} from "./feeds";
import { topicSlugs } from "./schema";
import type { PostSummary } from "./types";

const site = {
  siteUrl: "https://pedrosoares.dev",
  title: "Pedro Soares",
  description: "Artigos e notas. O texto vale sozinho.",
};

function summary(
  overrides: Partial<PostSummary> & Pick<PostSummary, "slug" | "title">,
): PostSummary {
  return {
    description: "Resumo.",
    date: "2026-12-21",
    type: "artigo",
    tags: ["computacao"],
    draft: false,
    ...overrides,
  };
}

describe("escapeXml", () => {
  it("escapes markup and quotes", () => {
    expect(escapeXml(`A & B <"c"> 'd'`)).toBe(
      "A &amp; B &lt;&quot;c&quot;&gt; &apos;d&apos;",
    );
  });
});

describe("absoluteUrl", () => {
  it("joins the site origin with a path", () => {
    expect(absoluteUrl("https://pedrosoares.dev/", "/")).toBe(
      "https://pedrosoares.dev/",
    );
    expect(absoluteUrl("https://pedrosoares.dev/", "/about")).toBe(
      "https://pedrosoares.dev/about",
    );
    expect(absoluteUrl("https://pedrosoares.dev", "posts/aula")).toBe(
      "https://pedrosoares.dev/posts/aula",
    );
  });
});

describe("rfc822Date", () => {
  it("prints the ISO date at midnight UTC", () => {
    expect(rfc822Date("2026-12-21")).toBe("Mon, 21 Dec 2026 00:00:00 GMT");
  });
});

describe("rssXml", () => {
  it("lists published posts with title, link, date, and summary", () => {
    const rss = rssXml(
      [
        summary({
          slug: "aula-big-o",
          title: "Aula didática sobre Big O",
          description: "Por que a notação existe.",
        }),
        summary({
          slug: "rascunho",
          title: "Rascunho",
          draft: true,
        }),
      ],
      site,
    );

    expect(rss).toContain("<title>Pedro Soares</title>");
    expect(rss).toContain("<language>pt-BR</language>");
    expect(rss).toContain("<title>Aula didática sobre Big O</title>");
    expect(rss).toContain(
      "<link>https://pedrosoares.dev/posts/aula-big-o</link>",
    );
    expect(rss).toContain("<pubDate>Mon, 21 Dec 2026 00:00:00 GMT</pubDate>");
    expect(rss).toContain(
      "<description>Por que a notação existe.</description>",
    );
    expect(rss).not.toContain("rascunho");
    expect(rss).not.toContain("Rascunho");
  });

  it("keeps the caller order so the catalog can list newest first", () => {
    const rss = rssXml(
      [
        summary({
          slug: "mais-novo",
          title: "Mais novo",
          date: "2026-12-23",
        }),
        summary({
          slug: "mais-antigo",
          title: "Mais antigo",
          date: "2026-12-20",
        }),
      ],
      site,
    );

    expect(rss.indexOf("Mais novo")).toBeLessThan(rss.indexOf("Mais antigo"));
  });

  it("escapes titles and descriptions in items", () => {
    const rss = rssXml(
      [
        summary({
          slug: "ampersand",
          title: "A & B",
          description: "menor < maior",
        }),
      ],
      site,
    );

    expect(rss).toContain("<title>A &amp; B</title>");
    expect(rss).toContain("<description>menor &lt; maior</description>");
  });
});

describe("contentSitemapEntries", () => {
  it("lists published posts and unique tags, skipping drafts", () => {
    expect(
      contentSitemapEntries([
        summary({
          slug: "aula-big-o",
          title: "Aula",
          tags: ["computacao", "engenharia-de-software"],
          date: "2026-12-21",
        }),
        summary({
          slug: "testes",
          title: "Testes",
          tags: ["computacao"],
          date: "2026-12-23",
        }),
        summary({
          slug: "rascunho",
          title: "Rascunho",
          tags: ["ia"],
          draft: true,
        }),
      ]),
    ).toEqual([
      { path: "/posts/aula-big-o", lastmod: "2026-12-21" },
      { path: "/posts/testes", lastmod: "2026-12-23" },
      ...topicSlugs.map((tag) => ({ path: `/tags/${tag}` })),
    ]);
  });
});

describe("sitemapXml", () => {
  it("writes loc and lastmod when present", () => {
    const sitemap = sitemapXml(
      [
        { path: "/" },
        { path: "/about" },
        { path: "/posts/aula-big-o", lastmod: "2026-12-21" },
      ],
      "https://pedrosoares.dev",
    );

    expect(sitemap).toContain("<loc>https://pedrosoares.dev/</loc>");
    expect(sitemap).toContain("<loc>https://pedrosoares.dev/about</loc>");
    expect(sitemap).toContain(
      "<loc>https://pedrosoares.dev/posts/aula-big-o</loc>",
    );
    expect(sitemap).toContain("<lastmod>2026-12-21</lastmod>");
    expect(sitemap.indexOf("/about")).toBeLessThan(sitemap.indexOf("lastmod"));
  });
});
