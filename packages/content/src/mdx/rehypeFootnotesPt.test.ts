import { describe, expect, it } from "vitest";
import { rehypeFootnotesPt } from "./rehypeFootnotesPt";

describe("rehypeFootnotesPt", () => {
  it("translates the default GFM footnotes heading and unhides it", () => {
    const heading = {
      type: "element",
      tagName: "h2",
      properties: { id: "footnote-label", className: ["sr-only"] },
      children: [{ type: "text", value: "Footnotes" }],
    };
    const tree = {
      type: "root",
      children: [heading],
    };

    rehypeFootnotesPt()(tree);

    expect(heading.children[0]).toMatchObject({
      type: "text",
      value: "Notas de rodapé",
    });
    expect(heading.properties.className).toBeUndefined();
  });

  it("translates footnote back-reference labels", () => {
    const back = {
      type: "element",
      tagName: "a",
      properties: {
        dataFootnoteBackref: "",
        ariaLabel: "Back to reference 1",
      },
      children: [{ type: "text", value: "↩" }],
    };
    const tree = { type: "root", children: [back] };

    rehypeFootnotesPt()(tree);

    expect(back.properties.ariaLabel).toBe("Voltar à referência 1");
  });

  it("leaves other headings alone", () => {
    const heading = {
      type: "element",
      tagName: "h2",
      properties: {},
      children: [{ type: "text", value: "Cobertura" }],
    };
    const tree = { type: "root", children: [heading] };

    rehypeFootnotesPt()(tree);

    expect(heading.children[0]).toMatchObject({
      value: "Cobertura",
    });
  });
});
