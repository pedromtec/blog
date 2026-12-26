import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Callout } from "./Callout";

describe("Callout", () => {
  it("labels a note callout as Nota by default", () => {
    render(<Callout>Texto.</Callout>);

    expect(screen.getByText("Nota")).toBeInTheDocument();
    expect(screen.getByText("Texto.")).toBeInTheDocument();
  });

  it.each([
    ["note", "Nota"],
    ["warning", "Atenção"],
  ] as const)("labels a %s callout as %s", (kind, label) => {
    render(<Callout kind={kind}>Texto.</Callout>);

    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("Texto.")).toBeInTheDocument();
  });
});
