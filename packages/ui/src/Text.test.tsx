import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";

describe("Text", () => {
  it("renders a paragraph by default", () => {
    const html = renderToStaticMarkup(<Text>Olá</Text>);

    expect(html.startsWith("<p")).toBe(true);
    expect(html).toContain("Olá");
  });

  it("renders the requested element", () => {
    const html = renderToStaticMarkup(
      <Text as="h1" size="xl">
        Pedro Soares
      </Text>,
    );

    expect(html.startsWith("<h1")).toBe(true);
    expect(html).toContain("Pedro Soares");
  });

  it("uses a distinct class for muted tone", () => {
    const body = renderToStaticMarkup(<Text>corpo</Text>);
    const muted = renderToStaticMarkup(<Text tone="muted">nota</Text>);

    const bodyClass = body.match(/class="([^"]+)"/)?.[1];
    const mutedClass = muted.match(/class="([^"]+)"/)?.[1];

    expect(bodyClass).toBeDefined();
    expect(mutedClass).toBeDefined();
    expect(mutedClass).not.toBe(bodyClass);
  });
});
