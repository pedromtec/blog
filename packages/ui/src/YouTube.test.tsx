import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { YouTube } from "./YouTube";

const title = "Vídeo: Aula didática sobre Big O";

describe("YouTube", () => {
  it("waits for a click before embedding a usable id", async () => {
    const user = userEvent.setup();
    render(<YouTube id="AbCdeFGhiJK" title={title} />);

    expect(screen.queryByTitle(title)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: `Carregar ${title}` }));

    expect(screen.getByTitle(title)).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/AbCdeFGhiJK",
    );
    expect(screen.getByRole("link", { name: "Pular o vídeo" })).toHaveAttribute(
      "href",
      "#texto",
    );
  });

  it("does not embed a placeholder or missing id", () => {
    const { rerender } = render(
      <YouTube
        title={title}
        channelHref="https://www.youtube.com/@pedrossoares"
      />,
    );

    expect(screen.queryByTitle(title)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Carregar vídeo" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Canal no YouTube" }),
    ).toHaveAttribute("href", "https://www.youtube.com/@pedrossoares");

    rerender(<YouTube id="xxxxxxxxxxx" title={title} />);

    expect(screen.queryByTitle(title)).not.toBeInTheDocument();
  });
});
