import { describe, expect, it } from "vitest";
import { createCatalog } from "./catalog";
import { ContentError, parsePost } from "./parse";
import type { Post } from "./types";

function post(frontmatter: string, slug: string, body = "Texto."): Post {
  return parsePost(`---\n${frontmatter}\n---\n\n${body}\n`, slug);
}

const draft = post(
  `title: "Rascunho"
description: "Ainda não publicado."
date: "2026-12-24"
type: artigo
series: fundamentos-algoritmos
draft: true
tags:
  - ia`,
  "rascunho",
);

const notes = post(
  `title: "Notas de aula"
description: "Errata da série."
date: "2026-12-20"
type: nota
tags:
  - computacao`,
  "notas-de-aula",
);

const video = post(
  `title: "Aula didática sobre Big O"
description: "Por que a notação existe."
date: "2026-12-21"
type: video
tags:
  - computacao
series: fundamentos-algoritmos`,
  "aula-big-o",
);

const article = post(
  `title: "Complexidade na prática"
description: "Depois da notação, o código."
date: "2026-12-22"
type: artigo
tags:
  - computacao
  - engenharia-de-software
series: fundamentos-algoritmos`,
  "complexidade-na-pratica",
);

const other = post(
  `title: "Testes de mutação"
description: "Por que cobertura não basta."
date: "2026-12-23"
type: artigo
tags:
  - engenharia-de-software`,
  "testes-de-mutacao",
);

const sameDateA = post(
  `title: "Primeiro slug"
description: "Desempate por slug."
date: "2026-12-10"
type: nota`,
  "aaa-primeiro",
);

const sameDateB = post(
  `title: "Segundo slug"
description: "Desempate por slug."
date: "2026-12-10"
type: nota`,
  "zzz-ultimo",
);

describe("createCatalog", () => {
  const catalog = createCatalog([draft, notes, video, article, other]);

  it("lists published posts newest first and hides drafts", () => {
    expect(catalog.listPublishedPosts().map((entry) => entry.slug)).toEqual([
      "testes-de-mutacao",
      "complexidade-na-pratica",
      "aula-big-o",
      "notas-de-aula",
    ]);
  });

  it("breaks date ties by slug", () => {
    const tied = createCatalog([sameDateB, sameDateA]);

    expect(tied.listPublishedPosts().map((entry) => entry.slug)).toEqual([
      "aaa-primeiro",
      "zzz-ultimo",
    ]);
  });

  it("returns a published post by slug and hides drafts", () => {
    expect(catalog.getPost("aula-big-o")?.title).toBe(
      "Aula didática sobre Big O",
    );
    expect(catalog.getPost("rascunho")).toBeUndefined();
    expect(catalog.getPost("nao-existe")).toBeUndefined();
  });

  it("omits the body from list endpoints", () => {
    expect(catalog.listPublishedPosts()[0]).not.toHaveProperty("body");
    expect(catalog.listPostsByTag("engenharia-de-software")[0]).not.toHaveProperty(
      "body",
    );
    expect(catalog.getPost("aula-big-o")).toHaveProperty("body");
  });

  it("filters published posts by tag", () => {
    expect(catalog.listPostsByTag("computacao").map((entry) => entry.slug)).toEqual(
      ["complexidade-na-pratica", "aula-big-o", "notas-de-aula"],
    );
    expect(
      catalog.listPostsByTag("engenharia-de-software").map((entry) => entry.slug),
    ).toEqual(["testes-de-mutacao", "complexidade-na-pratica"]);
    expect(catalog.listPostsByTag("ausente")).toEqual([]);
  });

  it("lists unique published tags in sorted order and ignores drafts", () => {
    expect(catalog.listPublishedTags()).toEqual([
      "computacao",
      "engenharia-de-software",
    ]);
    expect(createCatalog([]).listPublishedTags()).toEqual([]);
  });

  it("builds series navigation with a short index and omits missing neighbors", () => {
    expect(catalog.getSeriesNavigation("aula-big-o")).toEqual({
      series: "fundamentos-algoritmos",
      posts: [
        {
          slug: "aula-big-o",
          title: "Aula didática sobre Big O",
          date: "2026-12-21",
        },
        {
          slug: "complexidade-na-pratica",
          title: "Complexidade na prática",
          date: "2026-12-22",
        },
      ],
      previous: null,
      next: {
        slug: "complexidade-na-pratica",
        title: "Complexidade na prática",
      },
    });

    expect(catalog.getSeriesNavigation("complexidade-na-pratica")).toMatchObject({
      previous: { slug: "aula-big-o", title: "Aula didática sobre Big O" },
      next: null,
    });
  });

  it("returns no series navigation for drafts, standalone posts, or unknown slugs", () => {
    expect(catalog.getSeriesNavigation("rascunho")).toBeUndefined();
    expect(catalog.getSeriesNavigation("testes-de-mutacao")).toBeUndefined();
    expect(catalog.getSeriesNavigation("nao-existe")).toBeUndefined();
  });

  it("omits previous and next when a series has a single published post", () => {
    const lonely = createCatalog([
      post(
        `title: "Único da série"
description: "Sem vizinhos."
date: "2026-12-21"
type: artigo
series: sozinho`,
        "unico-da-serie",
      ),
    ]);

    expect(lonely.getSeriesNavigation("unico-da-serie")).toEqual({
      series: "sozinho",
      posts: [
        { slug: "unico-da-serie", title: "Único da série", date: "2026-12-21" },
      ],
      previous: null,
      next: null,
    });
  });

  it("orders a series from oldest to newest even when posts arrive newest first", () => {
    const reversed = createCatalog([article, video]);

    expect(
      reversed.getSeriesNavigation("aula-big-o")?.posts.map((entry) => entry.slug),
    ).toEqual(["aula-big-o", "complexidade-na-pratica"]);
  });

  it("breaks series date ties by slug", () => {
    const tied = createCatalog([
      post(
        `title: "Segundo slug"
description: "Desempate por slug."
date: "2026-12-10"
type: artigo
series: empate`,
        "zzz-ultimo",
      ),
      post(
        `title: "Primeiro slug"
description: "Desempate por slug."
date: "2026-12-10"
type: artigo
series: empate`,
        "aaa-primeiro",
      ),
    ]);

    expect(
      tied.getSeriesNavigation("zzz-ultimo")?.posts.map((entry) => entry.slug),
    ).toEqual(["aaa-primeiro", "zzz-ultimo"]);
  });

  it("rejects duplicate slugs", () => {
    expect(() => createCatalog([notes, notes])).toThrow(ContentError);
    expect(() => createCatalog([notes, notes])).toThrow(/Duplicate slug/);
  });
});
