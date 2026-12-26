import { describe, expect, it } from "vitest";
import {
  getPost,
  getSeriesNavigation,
  listPostsByTag,
  listPublishedPosts,
  listPublishedTags,
  loadBundledPosts,
  packageName,
} from "./index";

describe("packageName", () => {
  it("identifies the content package", () => {
    expect(packageName).toBe("@blog/content");
  });
});

describe("default catalog", () => {
  it("exposes published sample posts and hides the draft", () => {
    const slugs = listPublishedPosts().map((post) => post.slug);

    expect(slugs).toContain("aula-big-o");
    expect(slugs).toContain("complexidade-na-pratica");
    expect(slugs).toContain("testes-de-mutacao");
    expect(slugs).toContain("errata-big-o");
    expect(slugs).not.toContain("rascunho-privado");
    expect(listPublishedPosts()[0]).not.toHaveProperty("body");
  });

  it("does not put the sample draft in the bundled catalog", () => {
    expect(loadBundledPosts().map((post) => post.slug)).not.toContain(
      "rascunho-privado",
    );
  });

  it("returns a video lesson whose text stands without an embed", () => {
    const post = getPost("aula-big-o");

    expect(post?.type).toBe("video");
    expect(post?.youtube).toBeUndefined();
    expect(post?.body).toMatch(/notação/);
  });

  it("filters sample posts by tag", () => {
    expect(listPostsByTag("computacao").map((post) => post.slug)).toEqual(
      expect.arrayContaining(["aula-big-o", "complexidade-na-pratica"]),
    );
  });

  it("lists unique published tags in sorted order", () => {
    expect(listPublishedTags()).toEqual([
      "computacao",
      "engenharia-de-software",
    ]);
  });

  it("navigates the sample series", () => {
    expect(getSeriesNavigation("aula-big-o")?.next?.slug).toBe(
      "complexidade-na-pratica",
    );
    expect(getPost("rascunho-privado")).toBeUndefined();
  });
});
