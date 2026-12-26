import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostTypeLabel } from "./PostTypeLabel";

describe("PostTypeLabel", () => {
  it.each([
    ["artigo", "Artigo"],
    ["video", "Vídeo"],
    ["nota", "Nota"],
  ] as const)("renders the %s type as %s", (type, label) => {
    render(<PostTypeLabel type={type} />);

    expect(screen.getByLabelText(`Tipo: ${label}`)).toHaveTextContent(label);
  });
});
