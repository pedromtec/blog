import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("copies the code with an accessible button name", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    render(
      <CodeBlock>
        <code>const n = 1;</code>
      </CodeBlock>,
    );

    await user.click(screen.getByRole("button", { name: "Copiar código" }));

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith("const n = 1;");
    expect(screen.getByText("Código copiado")).toBeInTheDocument();
  });
});
