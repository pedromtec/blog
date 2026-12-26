import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon, iconNames } from "./Icon";

describe("Icon", () => {
  it.each(iconNames)("renders %s as a decorative svg", (name) => {
    render(<Icon name={name} data-testid="mark" />);

    const mark = screen.getByTestId("mark");

    expect(mark).toHaveAttribute("aria-hidden", "true");
    expect(mark).toHaveAttribute("focusable", "false");
    expect(mark).toHaveAttribute("data-icon", name);
  });
});
