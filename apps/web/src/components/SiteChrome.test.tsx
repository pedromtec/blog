import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { themeStorageKey } from "@blog/ui";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SiteThemeToggle } from "./SiteThemeToggle";

function memoryStorage(): Storage {
  const store = new Map<string, string>();

  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.get(key) ?? null;
    },
    key(index) {
      return [...store.keys()][index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, value);
    },
  };
}

describe("SiteHeader", () => {
  it("links Sobre and keeps RSS in the footer", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Pedro Soares" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Pedro Soares" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.queryByRole("link", { name: "Início" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "YouTube" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "RSS" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Ativar tema (claro|escuro)/ }),
    ).toBeInTheDocument();
  });

  it("marks Sobre as the current page on /about", () => {
    render(<SiteHeader pathname="/about" />);

    expect(screen.getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("link", { name: "Pedro Soares" }),
    ).not.toHaveAttribute("aria-current");
  });
});

describe("SiteFooter", () => {
  it("exposes Sobre, RSS, and YouTube", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "RSS" })).toHaveAttribute(
      "href",
      "/rss.xml",
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@pedrossoares",
    );
  });
});

describe("SiteThemeToggle", () => {
  beforeEach(() => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: memoryStorage(),
    });
  });

  afterEach(() => {
    window.localStorage.removeItem(themeStorageKey);
    delete document.documentElement.dataset.theme;
  });

  it("toggles to dark and persists the choice", async () => {
    const user = userEvent.setup();
    render(<SiteThemeToggle />);

    await user.click(
      screen.getByRole("button", { name: "Tema claro. Ativar tema escuro" }),
    );

    expect(
      screen.getByRole("button", { name: "Tema escuro. Ativar tema claro" }),
    ).toHaveTextContent("Tema escuro");
    expect(window.localStorage.getItem(themeStorageKey)).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("restores a stored dark preference after mount", async () => {
    window.localStorage.setItem(themeStorageKey, "dark");
    render(<SiteThemeToggle />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Tema escuro. Ativar tema claro" }),
      ).toHaveTextContent("Tema escuro");
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});
