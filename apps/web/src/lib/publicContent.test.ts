import { isNotFound } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import {
  loadPublishedFeed,
  loadPublishedPost,
  loadPublishedTag,
} from "./publicContent";

function threwNotFound(run: () => void): boolean {
  try {
    run();
    return false;
  } catch (error) {
    return isNotFound(error);
  }
}

describe("loadPublishedPost", () => {
  it.each([
    ["a draft slug", "rascunho-privado"],
    ["an unknown slug", "nao-existe"],
  ] as const)("throws not found for %s", (_label, slug) => {
    expect(threwNotFound(() => loadPublishedPost(slug))).toBe(true);
  });

  it("returns a published post", () => {
    expect(loadPublishedPost("aula-big-o").post.title).toBe(
      "Aula didática sobre Big O",
    );
  });

  it("includes series navigation when the post belongs to a series", () => {
    const { series } = loadPublishedPost("aula-big-o");

    expect(series?.series).toBe("fundamentos-algoritmos");
    expect(series?.next?.slug).toBe("complexidade-na-pratica");
    expect(series?.previous).toBeNull();
  });

  it("omits series navigation for a standalone post", () => {
    expect(loadPublishedPost("testes-de-mutacao").series).toBeUndefined();
  });
});

describe("loadPublishedTag", () => {
  it("throws not found for an unknown tag", () => {
    expect(threwNotFound(() => loadPublishedTag("nao-existe"))).toBe(true);
  });

  it("returns published posts for a known tag", () => {
    const { posts, tags } = loadPublishedTag("computacao");

    expect(posts.map((post) => post.slug)).toEqual(
      expect.arrayContaining(["aula-big-o", "complexidade-na-pratica"]),
    );
    expect(tags).toEqual(["computacao", "engenharia-de-software"]);
  });

  it("returns an empty list for a known topic without posts", () => {
    expect(threwNotFound(() => loadPublishedTag("ia"))).toBe(false);
    expect(loadPublishedTag("ia").posts).toEqual([]);
    expect(loadPublishedTag("ia").tags).toEqual([
      "ia",
      "computacao",
      "engenharia-de-software",
    ]);
  });
});

describe("loadPublishedFeed", () => {
  it("lists published posts without the draft", () => {
    const slugs = loadPublishedFeed().posts.map((post) => post.slug);

    expect(slugs).toContain("aula-big-o");
    expect(slugs).not.toContain("rascunho-privado");
  });

  it("includes only tags that have a published post", () => {
    expect(loadPublishedFeed().tags).toEqual([
      "computacao",
      "engenharia-de-software",
    ]);
  });
});
