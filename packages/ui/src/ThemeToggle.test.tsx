import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "./ThemeToggle";
import type { ThemePreference } from "./theme";

function stubPrefersDark(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-color-scheme: dark)" ? matches : false,
      media: query,
      addEventListener: vi.fn<(type: string, listener: () => void) => void>(),
      removeEventListener: vi.fn<(type: string, listener: () => void) => void>(),
    })),
  );
}

describe("ThemeToggle", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the light appearance and switches to dark", async () => {
    const user = userEvent.setup();
    const onPreferenceChange = vi.fn<(next: ThemePreference) => void>();
    stubPrefersDark(false);

    render(
      <ThemeToggle preference="light" onPreferenceChange={onPreferenceChange} />,
    );

    const toggle = screen.getByRole("button", {
      name: "Tema claro. Ativar tema escuro",
    });
    expect(toggle).toHaveTextContent("Tema claro");

    await user.click(toggle);

    expect(onPreferenceChange).toHaveBeenCalledTimes(1);
    expect(onPreferenceChange).toHaveBeenCalledWith("dark");
  });

  it("shows the dark appearance and switches to light", async () => {
    const user = userEvent.setup();
    const onPreferenceChange = vi.fn<(next: ThemePreference) => void>();
    stubPrefersDark(false);

    render(
      <ThemeToggle preference="dark" onPreferenceChange={onPreferenceChange} />,
    );

    const toggle = screen.getByRole("button", {
      name: "Tema escuro. Ativar tema claro",
    });
    expect(toggle).toHaveTextContent("Tema escuro");

    await user.click(toggle);

    expect(onPreferenceChange).toHaveBeenCalledWith("light");
  });

  it("follows the system appearance until the reader toggles", async () => {
    const user = userEvent.setup();
    const onPreferenceChange = vi.fn<(next: ThemePreference) => void>();
    stubPrefersDark(true);

    render(
      <ThemeToggle
        preference="system"
        onPreferenceChange={onPreferenceChange}
      />,
    );

    expect(
      await screen.findByRole("button", {
        name: "Tema escuro. Ativar tema claro",
      }),
    ).toHaveTextContent("Tema escuro");

    await user.click(
      screen.getByRole("button", { name: "Tema escuro. Ativar tema claro" }),
    );

    expect(onPreferenceChange).toHaveBeenCalledWith("light");
  });
});
