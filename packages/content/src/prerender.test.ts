import { describe, expect, it } from "vitest";
import { loadPrerenderParams, prerenderParams } from "./prerender";
import type { PostSummary } from "./types";

function summary(slug: string, tags: string[]): Pick<PostSummary, "slug" | "tags"> {
  return { slug, tags };
}

describe("prerenderParams", () => {
  it("lists a page for each published slug and unique tag", () => {
    expect(
      prerenderParams([
        summary("aula-big-o", ["algoritmos", "complexidade"]),
        summary("testes-de-mutacao", ["testes"]),
        summary("nota-sem-tag", []),
      ]),
    ).toEqual([
      { path: "/posts/aula-big-o" },
      { path: "/posts/testes-de-mutacao" },
      { path: "/posts/nota-sem-tag" },
      { path: "/tags/algoritmos" },
      { path: "/tags/complexidade" },
      { path: "/tags/testes" },
    ]);
  });

  it("dedupes tags and sorts them", () => {
    expect(
      prerenderParams([
        summary("mais-novo", ["zebra", "algoritmos"]),
        summary("mais-antigo", ["algoritmos"]),
      ]).filter((page) => page.path.startsWith("/tags/")),
    ).toEqual([{ path: "/tags/algoritmos" }, { path: "/tags/zebra" }]);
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
        "/tags/algoritmos",
        "/tags/complexidade",
        "/tags/testes",
      ]),
    );
    expect(paths).not.toContain("/posts/rascunho-privado");
  });
});
