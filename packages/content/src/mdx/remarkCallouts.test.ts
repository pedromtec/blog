import { describe, expect, it } from "vitest";
import { ContentError } from "../parse";
import { remarkCallouts } from "./remarkCallouts";
import { remarkImageAlt } from "./remarkImageAlt";
import { remarkMermaidCaption } from "./remarkMermaidCaption";
import type { Root } from "mdast";

describe("remarkCallouts", () => {
  it("maps note and warning directives to Callout", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "containerDirective",
          name: "note",
          children: [],
        },
        {
          type: "containerDirective",
          name: "warning",
          children: [],
        },
      ],
    } as Root;

    remarkCallouts()(tree);

    expect(tree.children[0]).toMatchObject({
      data: { hName: "aside", hProperties: { "data-callout": "note" } },
    });
    expect(tree.children[1]).toMatchObject({
      data: { hName: "aside", hProperties: { "data-callout": "warning" } },
    });
  });

  it("rejects unknown directives", () => {
    const tree = {
      type: "root",
      children: [{ type: "containerDirective", name: "spoiler", children: [] }],
    } as Root;

    expect(() => remarkCallouts()(tree)).toThrow(ContentError);
    expect(() => remarkCallouts()(tree)).toThrow(/:::note or :::warning/);
  });
});

describe("remarkMermaidCaption", () => {
  it("accepts a mermaid fence after a paragraph", () => {
    const tree = {
      type: "root",
      children: [
        { type: "paragraph", children: [{ type: "text", value: "Fluxo do CI." }] },
        { type: "code", lang: "mermaid", value: "flowchart LR\nA-->B" },
      ],
    } as Root;

    expect(() => remarkMermaidCaption()(tree)).not.toThrow();
    expect(tree.children[1]).toMatchObject({
      data: { hProperties: { dataCaption: "Fluxo do CI." } },
    });
  });

  it("rejects a mermaid fence without a description", () => {
    const tree = {
      type: "root",
      children: [{ type: "code", lang: "mermaid", value: "flowchart LR\nA-->B" }],
    } as Root;

    expect(() => remarkMermaidCaption()(tree)).toThrow(/text description/);
  });

  it("ignores non-mermaid code fences", () => {
    const tree = {
      type: "root",
      children: [{ type: "code", lang: "ts", value: "const n = 1;" }],
    } as Root;

    expect(() => remarkMermaidCaption()(tree)).not.toThrow();
  });
});

describe("remarkImageAlt", () => {
  it("rejects images without alt text", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "paragraph",
          children: [{ type: "image", url: "/chart.png", alt: "" }],
        },
      ],
    } as Root;

    expect(() => remarkImageAlt()(tree)).toThrow(/alt text/);
  });

  it("rejects images with missing or whitespace-only alt text", () => {
    const missingAlt = {
      type: "root",
      children: [
        {
          type: "paragraph",
          children: [{ type: "image", url: "/chart.png" }],
        },
      ],
    } as Root;
    const whitespaceAlt = {
      type: "root",
      children: [
        {
          type: "paragraph",
          children: [{ type: "image", url: "/chart.png", alt: "   " }],
        },
      ],
    } as Root;

    expect(() => remarkImageAlt()(missingAlt)).toThrow(ContentError);
    expect(() => remarkImageAlt()(whitespaceAlt)).toThrow(/alt text/);
  });

  it("accepts images with alt text", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "paragraph",
          children: [
            { type: "image", url: "/chart.png", alt: "Gráfico de crescimento" },
          ],
        },
      ],
    } as Root;

    expect(() => remarkImageAlt()(tree)).not.toThrow();
  });
});
