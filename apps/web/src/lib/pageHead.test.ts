import { describe, expect, it } from "vitest";
import { pageHead } from "./pageHead";

describe("pageHead", () => {
  it("uses the site name alone on the home title", () => {
    const head = pageHead({
      title: "Pedro Soares",
      path: "/",
    });

    expect(head.meta).toEqual(
      expect.arrayContaining([
        { title: "Pedro Soares" },
        {
          name: "description",
          content:
            "Artigos, resumos das aulas e notas auxiliares. O texto vale sozinho.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://pedrosoares.dev/" },
        { property: "og:locale", content: "pt_BR" },
      ]),
    );
    expect(head.links).toEqual([
      { rel: "canonical", href: "https://pedrosoares.dev/" },
    ]);
  });

  it("prefixes inner pages and marks articles", () => {
    const head = pageHead({
      title: "Aula didática sobre Big O",
      description: "Por que a notação existe.",
      path: "/posts/aula-big-o",
      type: "article",
    });

    expect(head.meta).toEqual(
      expect.arrayContaining([
        { title: "Aula didática sobre Big O · Pedro Soares" },
        { name: "description", content: "Por que a notação existe." },
        { property: "og:type", content: "article" },
        {
          property: "og:url",
          content: "https://pedrosoares.dev/posts/aula-big-o",
        },
      ]),
    );
    expect(head.links).toEqual([
      {
        rel: "canonical",
        href: "https://pedrosoares.dev/posts/aula-big-o",
      },
    ]);
  });
});
