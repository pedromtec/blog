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

    const button = screen.getByRole("button", { name: "Copiar código" });
    expect(button).toHaveTextContent("Copiar");

    await user.click(button);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith("const n = 1;");
    expect(screen.getByRole("button", { name: "Copiado" })).toBeInTheDocument();
    expect(screen.getByText("Código copiado")).toBeInTheDocument();
  });

  it("does not announce a copy until the button is used", () => {
    render(
      <CodeBlock>
        <code>const n = 1;</code>
      </CodeBlock>,
    );

    expect(screen.getByRole("status")).toHaveTextContent("");
    expect(screen.queryByText("Código copiado")).not.toBeInTheDocument();
  });

  it("copies nested, numeric, and empty children as plain text", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    render(
      <CodeBlock>
        {null}
        {false}
        {"const n = "}
        {1}
        {";"}
      </CodeBlock>,
    );

    await user.click(screen.getByRole("button", { name: "Copiar código" }));

    expect(writeText).toHaveBeenCalledWith("const n = 1;");
  });
});
