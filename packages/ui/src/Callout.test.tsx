import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Callout } from "./Callout";

describe("Callout", () => {
  it.each([
    ["note", "Nota"],
    ["warning", "Atenção"],
  ] as const)("labels a %s callout as %s", (kind, label) => {
    render(<Callout kind={kind}>Texto.</Callout>);

    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("Texto.")).toBeInTheDocument();
  });
});
