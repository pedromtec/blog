import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";

describe("Text", () => {
  it("renders a paragraph by default", () => {
    render(<Text>Olá</Text>);

    expect(screen.getByText("Olá").tagName).toBe("P");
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
