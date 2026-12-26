import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { YouTube } from "./YouTube";

describe("YouTube", () => {
  it("embeds the id without autoplay and names the iframe", () => {
    render(<YouTube id="xxxxxxxxxxx" title="Vídeo: Aula didática sobre Big O" />);

    const frame = screen.getByTitle("Vídeo: Aula didática sobre Big O");

    expect(frame).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/xxxxxxxxxxx",
    );
    expect(
      screen.getByText("Player do YouTube. O texto do post vale sem o vídeo."),
    ).toBeInTheDocument();
  });
});
