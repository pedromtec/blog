import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Prose } from "./Prose";

describe("Prose", () => {
  it("keeps the post body available as text", () => {
    render(<Prose>A notação Big O descreve o crescimento.</Prose>);

    expect(
      screen.getByText("A notação Big O descreve o crescimento."),
    ).toBeInTheDocument();
  });
});
