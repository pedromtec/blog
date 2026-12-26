import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Callout } from "./Callout";

describe("Callout", () => {
  it("labels a note callout as Observação by default", () => {
    render(<Callout>Texto.</Callout>);

    expect(
      screen.getByRole("complementary", { name: "Observação" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Texto.")).toBeInTheDocument();
    expect(screen.getByTestId("callout-icon")).toHaveAttribute(
      "data-icon",
      "info",
    );
  });

  it.each([
    ["note", "Observação", "info"],
    ["warning", "Atenção", "warning"],
  ] as const)("labels a %s callout as %s with a %s icon", (kind, label, icon) => {
    render(<Callout kind={kind}>Texto.</Callout>);

    expect(
      screen.getByRole("complementary", { name: label }),
    ).toBeInTheDocument();
    expect(screen.getByText("Texto.")).toBeInTheDocument();
    expect(screen.getByTestId("callout-icon")).toHaveAttribute("data-icon", icon);
  });
});
