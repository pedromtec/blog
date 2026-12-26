import { describe, expect, it } from "vitest";
import { ContentError, parsePost } from "./parse";

function source(frontmatter: string, body = "O texto vale sem o vídeo."): string {
  return `---\n${frontmatter}\n---\n\n${body}\n`;
}

const validArticle = `title: "Aula didática sobre Big O"
description: "Por que a notação existe."
date: "2026-12-21"
type: artigo
tags:
  - computacao
draft: false`;

describe("parsePost", () => {
  it("parses frontmatter and keeps the raw body", () => {
    const post = parsePost(source(validArticle, "Corpo em Markdown."), "aula-big-o");

    expect(post).toMatchObject({
      slug: "aula-big-o",
      title: "Aula didática sobre Big O",
      description: "Por que a notação existe.",
      date: "2026-12-21",
      type: "artigo",
      tags: ["computacao"],
      draft: false,
      body: "Corpo em Markdown.",
    });
    expect("series" in post).toBe(false);
    expect("youtube" in post).toBe(false);
  });

  it("defaults tags to an empty list and draft to false", () => {
    const post = parsePost(
      source(`title: "Nota curta"
description: "Uma errata."
date: "2026-12-20"
type: nota`),
      "errata",
    );

    expect(post.tags).toEqual([]);
    expect(post.draft).toBe(false);
  });

  it("accepts a video post with a YouTube id", () => {
    const post = parsePost(
      source(`title: "Aula didática sobre Big O"
description: "Como ler um gráfico de crescimento."
date: "2026-12-21"
type: video
tags:
  - computacao
series: fundamentos-algoritmos
youtube: "AbCdeFGhiJK"`),
      "aula-big-o",
    );

    expect(post.type).toBe("video");
    expect(post.youtube).toBe("AbCdeFGhiJK");
    expect(post.series).toBe("fundamentos-algoritmos");
  });

  it("accepts a video post without a YouTube id", () => {
    const post = parsePost(
      source(`title: "Vídeo sem id"
description: "O texto vale sem o vídeo."
date: "2026-12-21"
type: video`),
      "video-sem-id",
    );

    expect(post.type).toBe("video");
    expect("youtube" in post).toBe(false);
  });

  it("rejects a placeholder YouTube id", () => {
    expect(() =>
      parsePost(
        source(`title: "Vídeo"
description: "Id falso."
date: "2026-12-21"
type: video
youtube: "xxxxxxxxxxx"`),
        "video-placeholder",
      ),
    ).toThrow(/placeholder/);
  });

  it("rejects a YouTube URL or iframe instead of an id", () => {
    expect(() =>
      parsePost(
        source(`title: "Vídeo"
description: "URL no lugar do id."
date: "2026-12-21"
type: video
youtube: "https://youtu.be/xxxxxxxxxxx"`),
        "video-url",
      ),
    ).toThrow(/YouTube video id/);

    expect(() =>
      parsePost(
        source(`title: "Vídeo"
description: "iframe no lugar do id."
date: "2026-12-21"
type: video
youtube: "<iframe src='https://youtube.com/embed/xxxxxxxxxxx'>"`),
        "video-iframe",
      ),
    ).toThrow(/YouTube video id/);
  });

  it("rejects a tag outside the topic vocabulary", () => {
    expect(() =>
      parsePost(
        source(`title: "Fora do vocabulário"
description: "Tag antiga."
date: "2026-12-21"
type: nota
tags:
  - algoritmos`),
        "tag-antiga",
      ),
    ).toThrow(/Invalid option/i);
  });

  it("rejects an invalid slug taken from the filename", () => {
    expect(() => parsePost(source(validArticle), "Aula Big O")).toThrow(
      /Invalid slug/,
    );
  });

  it("rejects a file without frontmatter", () => {
    expect(() => parsePost("# Só um título\n", "sem-frontmatter")).toThrow(
      /missing YAML frontmatter/,
    );
  });

  it("rejects frontmatter that is not a YAML object", () => {
    expect(() => parsePost("---\nnull\n---\n\nTexto.\n", "yaml-nulo")).toThrow(
      /must be a YAML object/,
    );
    expect(() => parsePost("---\n[]\n---\n\nTexto.\n", "yaml-lista")).toThrow(
      /must be a YAML object/,
    );
    expect(() => parsePost("---\n\"texto\"\n---\n\nTexto.\n", "yaml-texto")).toThrow(
      /must be a YAML object/,
    );
  });

  it("omits nullish optional fields from YAML", () => {
    const post = parsePost(
      source(`title: "Nota curta"
description: "Uma errata."
date: "2026-12-20"
type: nota
series: null
youtube: null`),
      "errata-nula",
    );

    expect("series" in post).toBe(false);
    expect("youtube" in post).toBe(false);
  });

  it("rejects an invalid date", () => {
    expect(() =>
      parsePost(
        source(`title: "Data errada"
description: "Não é ISO."
date: "21-12-2026"
type: nota`),
        "data-errada",
      ),
    ).toThrow(ContentError);
  });
});
