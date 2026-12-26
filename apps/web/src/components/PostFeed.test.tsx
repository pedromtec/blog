import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PostSummary } from "@blog/content";
import { PostFeed } from "./PostFeed";

const sample: PostSummary = {
  slug: "aula-big-o",
  title: "Aula didática sobre Big O",
  description: "Por que a notação existe.",
  date: "2026-12-21",
  type: "video",
  tags: ["computacao"],
  series: "fundamentos-algoritmos",
  draft: false,
};

describe("PostFeed", () => {
  it("lists title, description, type, and date", () => {
    render(<PostFeed posts={[sample]} />);

    expect(
      screen.getByRole("heading", { level: 2, name: sample.title }),
    ).toBeInTheDocument();
    expect(screen.getByText("Por que a notação existe.")).toBeInTheDocument();
    expect(screen.getByText("Vídeo")).toBeInTheDocument();
    expect(screen.getByText("21 de dezembro de 2026")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: sample.title })).toHaveAttribute(
      "href",
      "/posts/aula-big-o",
    );
    expect(screen.getByRole("link", { name: "Computação" })).toHaveAttribute(
      "href",
      "/tags/computacao",
    );
    expect(screen.getByRole("link", { name: "Computação" })).toHaveAttribute(
      "data-topic",
      "computacao",
    );
    expect(screen.getByText("Série: Fundamentos algoritmos")).toBeInTheDocument();
  });

  it("says when the feed is empty", () => {
    render(<PostFeed posts={[]} />);

    expect(screen.getByText("Ainda não há posts publicados.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sobre o blog" })).toHaveAttribute(
      "href",
      "/about",
    );
  });
});
