import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  it("links the main sections including RSS", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@pedrossoares",
    );
    expect(screen.getByRole("link", { name: "RSS" })).toHaveAttribute(
      "href",
      "https://pedrosoares.dev/rss.xml",
    );
  });
});

describe("SiteFooter", () => {
  it("exposes RSS and YouTube", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: "RSS" })).toHaveAttribute(
      "href",
      "https://pedrosoares.dev/rss.xml",
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@pedrossoares",
    );
  });
});
