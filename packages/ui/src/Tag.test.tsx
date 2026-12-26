import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tag } from "./Tag";

describe("Tag", () => {
  it("renders a bordered subject link", () => {
    render(
      <Tag href="/tags/computacao" topic="computacao">
        Computação
      </Tag>,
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
  });

  it("marks the current filter", () => {
    render(
      <Tag href="/tags/ia" topic="ia" current>
        Inteligência artificial
      </Tag>,
    );

    expect(
      screen.getByRole("link", { name: "Inteligência artificial" }),
    ).toHaveAttribute("aria-current", "page");
  });
});
