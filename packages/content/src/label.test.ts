import { describe, expect, it } from "vitest";
import { labelFromSlug, topicLabel } from "./label";

describe("labelFromSlug", () => {
  it("capitalizes the first word and keeps the rest lowercase", () => {
    expect(labelFromSlug("algoritmos")).toBe("Algoritmos");
    expect(labelFromSlug("fundamentos-algoritmos")).toBe(
      "Fundamentos algoritmos",
    );
  });

  it("returns the original slug when it has no words", () => {
    expect(labelFromSlug("")).toBe("");
  });
});

describe("topicLabel", () => {
  it("uses the authored label for a known topic", () => {
    expect(topicLabel("system-design")).toBe("Design de sistemas");
    expect(topicLabel("engenharia-de-software")).toBe("Engenharia de Software");
    expect(topicLabel("ia")).toBe("Inteligência artificial");
  });

  it("falls back to the slug label for unknown values", () => {
    expect(topicLabel("fundamentos-algoritmos")).toBe(
      "Fundamentos algoritmos",
    );
  });
});
