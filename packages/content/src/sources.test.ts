import { describe, expect, it } from "vitest";
import { loadPostsFromSources } from "./sources";

describe("loadPostsFromSources", () => {
  it("parses slugs from file paths", () => {
    const posts = loadPostsFromSources({
      "../../../content/posts/aula-big-o.mdx": `---
title: "Aula didática sobre Big O"
description: "Por que a notação existe."
date: "2026-12-21"
type: artigo
---

Corpo
`,
    });

    expect(posts).toHaveLength(1);
    expect(posts[0]?.slug).toBe("aula-big-o");
    expect(posts[0]?.title).toBe("Aula didática sobre Big O");
  });
});
