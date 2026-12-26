import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";
import styles from "./Text.module.css";

describe("Text", () => {
  it("renders a paragraph by default", () => {
    render(<Text>Olá</Text>);

    const node = screen.getByText("Olá");
    expect(node.tagName).toBe("P");
    expect(node.className.split(" ")).toEqual(
      expect.arrayContaining([styles.text, styles.md, styles.default]),
    );
  });

  it("renders the requested heading", () => {
    render(
      <Text as="h1" size="xl">
        Pedro Soares
      </Text>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Pedro Soares" }),
    ).toBeInTheDocument();
  });

  it("keeps muted copy findable by the reader", () => {
    render(<Text tone="muted">nota</Text>);

    expect(screen.getByText("nota")).toBeInTheDocument();
  });

  it("merges onto a child when asChild is set", () => {
    render(
      <Text asChild tone="accent">
        <a href="#sobre">Sobre</a>
      </Text>,
    );

    const link = screen.getByRole("link", { name: "Sobre" });
    expect(link).toHaveAttribute("href", "#sobre");
  });
});
