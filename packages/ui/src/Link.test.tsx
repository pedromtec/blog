import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Link } from "./Link";

describe("Link", () => {
  it("renders an anchor with the given href", () => {
    render(<Link href="/about">Sobre</Link>);

    expect(screen.getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "href",
      "/about",
    );
  });

  it("merges onto a child when asChild is set", () => {
    render(
      <Link asChild>
        <a href="https://www.youtube.com/@pedrossoares">YouTube</a>
      </Link>,
    );

    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@pedrossoares",
    );
  });
});
