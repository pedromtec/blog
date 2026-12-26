import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MdxContent } from "../components/MdxContent";
import { getPostContent } from "./postContent";

describe("getPostContent", () => {
  it("renders compiled MDX for a published sample post", () => {
    const Content = getPostContent("testes-de-mutacao");

    expect(Content).toEqual(expect.any(Function));

    render(
      <MdxContent>
        <Content />
      </MdxContent>,
    );

    expect(screen.getByText("Observação")).toBeInTheDocument();
    expect(
      screen.getByText(/Mutação não substitui o teste que você já escreveu/),
    ).toBeInTheDocument();
  });

  it("does not expose draft MDX", () => {
    expect(getPostContent("rascunho-privado")).toBeUndefined();
  });
});
