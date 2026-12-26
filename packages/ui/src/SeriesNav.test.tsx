import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SeriesNav } from "./SeriesNav";

const posts = [
  { slug: "aula-big-o", title: "Aula didática sobre Big O" },
  { slug: "complexidade-na-pratica", title: "Complexidade na prática" },
];

describe("SeriesNav", () => {
  it("lists the series and links to neighbors", () => {
    render(
      <SeriesNav
        posts={posts}
        previous={null}
        next={posts[1]}
        currentSlug="aula-big-o"
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Nesta série" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Aula didática sobre Big O")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("link", { name: "Complexidade na prática" }),
    ).toHaveAttribute("href", "/posts/complexidade-na-pratica");
    expect(
      screen.getByRole("link", { name: "Próximo: Complexidade na prática" }),
    ).toHaveAttribute("href", "/posts/complexidade-na-pratica");
    expect(
      screen.queryByRole("link", { name: /Anterior:/ }),
    ).not.toBeInTheDocument();
  });

  it("omits neighbor links when the series has a single post", () => {
    render(
      <SeriesNav
        posts={[posts[0]]}
        previous={null}
        next={null}
        currentSlug="aula-big-o"
      />,
    );

    expect(screen.queryByRole("link", { name: /Anterior:/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Próximo:/ })).not.toBeInTheDocument();
  });

  it("links to the previous post from the last in the series", () => {
    render(
      <SeriesNav
        posts={posts}
        previous={posts[0]}
        next={null}
        currentSlug="complexidade-na-pratica"
      />,
    );

    expect(
      screen.getByRole("link", { name: "Anterior: Aula didática sobre Big O" }),
    ).toHaveAttribute("href", "/posts/aula-big-o");
    expect(
      screen.queryByRole("link", { name: /Próximo:/ }),
    ).not.toBeInTheDocument();
  });

  it("uses a custom post href when the site is not at the root", () => {
    render(
      <SeriesNav
        posts={posts}
        previous={null}
        next={posts[1]}
        currentSlug="aula-big-o"
        postHref={(slug) => `/blog/posts/${slug}`}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Complexidade na prática" }),
    ).toHaveAttribute("href", "/blog/posts/complexidade-na-pratica");
  });
});
