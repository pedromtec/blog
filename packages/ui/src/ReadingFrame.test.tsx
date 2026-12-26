import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReadingFrame } from "./ReadingFrame";
import styles from "./ReadingFrame.module.css";

describe("ReadingFrame", () => {
  it("renders a centered div by default", () => {
    render(<ReadingFrame>Conteúdo</ReadingFrame>);

    const node = screen.getByText("Conteúdo");
    expect(node.tagName).toBe("DIV");
    expect(node).toHaveClass(styles.frame);
  });

  it.each([
    ["header", "banner"],
    ["main", "main"],
    ["footer", "contentinfo"],
  ] as const)("renders a %s landmark", (as, role) => {
    render(<ReadingFrame as={as}>Área</ReadingFrame>);

    expect(screen.getByRole(role)).toHaveClass(styles.frame);
  });

  it("keeps the main landmark focusable for the skip link", () => {
    render(
      <ReadingFrame as="main" id="conteudo" tabIndex={-1}>
        Post
      </ReadingFrame>,
    );

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "conteudo");
    expect(main).toHaveAttribute("tabindex", "-1");
    expect(main).not.toHaveClass(styles.wide);
  });

  it("widens chrome without dropping the reading frame", () => {
    render(
      <ReadingFrame as="header" wide>
        Menu
      </ReadingFrame>,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass(styles.frame);
    expect(header).toHaveClass(styles.wide);
  });
});
