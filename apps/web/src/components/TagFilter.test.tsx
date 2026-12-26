import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TagFilter } from "./TagFilter";

describe("TagFilter", () => {
  it("does not render when there are no tags", () => {
    render(<TagFilter tags={[]} />);

    expect(
      screen.queryByRole("navigation", { name: "Filtrar por assunto" }),
    ).not.toBeInTheDocument();
  });

  it("lists Todos and each topic as a filter", () => {
    render(<TagFilter tags={["computacao", "ia"]} />);

    expect(
      screen.getByRole("navigation", { name: "Filtrar por assunto" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Todos" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Todos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Computação" })).toHaveAttribute(
      "href",
      "/tags/computacao",
    );
    expect(screen.getByRole("link", { name: "Computação" })).toHaveAttribute(
      "data-topic",
      "computacao",
    );
    expect(
      screen.getByRole("link", { name: "Computação" }),
    ).not.toHaveAttribute("aria-current");
    expect(
      screen.getByRole("link", { name: "Inteligência artificial" }),
    ).toHaveAttribute("href", "/tags/ia");
    expect(
      screen.getByRole("link", { name: "Inteligência artificial" }),
    ).toHaveAttribute("data-topic", "ia");
  });

  it("marks the current tag instead of Todos", () => {
    render(<TagFilter tags={["computacao", "ia"]} current="ia" />);

    expect(screen.getByRole("link", { name: "Todos" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(
      screen.getByRole("link", { name: "Inteligência artificial" }),
    ).toHaveAttribute("aria-current", "page");
  });
});
