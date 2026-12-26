import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ContentError } from "./parse";
import {
  defaultPostsDirectory,
  loadCatalogFromDirectory,
  loadPostsFromDirectory,
} from "./files";

const fixturesPosts = join(import.meta.dirname, "../fixtures/posts");

describe("loadPostsFromDirectory", () => {
  it("loads mdx files, ignores other files, and hides drafts from the catalog", () => {
    const posts = loadPostsFromDirectory(fixturesPosts);
    const catalog = loadCatalogFromDirectory(fixturesPosts);

    expect(posts.map((entry) => entry.slug).toSorted()).toEqual([
      "aula-big-o",
      "complexidade-na-pratica",
      "notas-de-aula",
      "rascunho",
      "testes-de-mutacao",
    ]);
    expect(catalog.listPublishedPosts().map((entry) => entry.slug)).toEqual([
      "testes-de-mutacao",
      "complexidade-na-pratica",
      "aula-big-o",
      "notas-de-aula",
    ]);
    expect(catalog.getPost("rascunho")).toBeUndefined();
  });

  it("throws when the directory does not exist", () => {
    expect(() => loadPostsFromDirectory(join(fixturesPosts, "missing"))).toThrow(
      ContentError,
    );
  });
});

describe("defaultPostsDirectory", () => {
  it("points at content/posts in the repo root", () => {
    expect(defaultPostsDirectory().replaceAll("\\", "/")).toMatch(
      /\/content\/posts$/,
    );
  });
});
