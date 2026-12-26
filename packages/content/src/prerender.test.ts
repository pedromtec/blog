import { describe, expect, it } from "vitest";
import { loadPrerenderParams, prerenderParams } from "./prerender";
import { topicSlugs } from "./schema";
import type { PostSummary } from "./types";

function summary(slug: string, tags: string[]): Pick<PostSummary, "slug" | "tags"> {
  return { slug, tags: tags as PostSummary["tags"] };
}

describe("prerenderParams", () => {
  it("lists a page for each published slug and every topic", () => {
    expect(
      prerenderParams([
        summary("aula-big-o", ["computacao"]),
        summary("testes-de-mutacao", ["engenharia-de-software"]),
        summary("nota-sem-tag", []),
      ]),
    ).toEqual([
      { path: "/posts/aula-big-o" },
      { path: "/posts/testes-de-mutacao" },
      { path: "/posts/nota-sem-tag" },
      ...topicSlugs.map((tag) => ({ path: `/tags/${tag}` })),
    ]);
  });

  it("lists every topic even when posts only use a subset", () => {
    expect(
      prerenderParams([summary("mais-novo", ["computacao"])]).filter((page) =>
        page.path.startsWith("/tags/"),
      ),
    ).toEqual(topicSlugs.map((tag) => ({ path: `/tags/${tag}` })));
  });
});

describe("loadPrerenderParams", () => {
  it("uses the published file catalog and skips drafts", () => {
    const paths = loadPrerenderParams().map((page) => page.path);

    expect(paths).toEqual(
      expect.arrayContaining([
        "/posts/aula-big-o",
        "/posts/complexidade-na-pratica",
        "/posts/testes-de-mutacao",
        "/posts/errata-big-o",
        "/tags/frontend",
        "/tags/system-design",
        "/tags/ia",
        "/tags/computacao",
        "/tags/engenharia-de-software",
      ]),
    );
    expect(paths).not.toContain("/posts/rascunho-privado");
  });
});
