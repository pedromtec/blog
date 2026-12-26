import { afterEach, describe, expect, it } from "vitest";
import {
  applyThemePreference,
  isThemePreference,
  nextThemePreference,
  readThemePreference,
  resolveThemeAppearance,
  themeBootScript,
  themeStorageKey,
  writeThemePreference,
} from "./theme";

function memoryStorage(initial: Record<string, string> = {}): Storage {
  const store = new Map(Object.entries(initial));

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

describe("theme preference", () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it("accepts only the three stored values", () => {
    expect(isThemePreference("system")).toBe(true);
    expect(isThemePreference("light")).toBe(true);
    expect(isThemePreference("dark")).toBe(true);
    expect(isThemePreference("sepia")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
    expect(isThemePreference(undefined)).toBe(false);
  });

  it("reads a stored preference and falls back to system", () => {
    expect(
      readThemePreference(memoryStorage({ [themeStorageKey]: "dark" })),
    ).toBe("dark");
    expect(
      readThemePreference(memoryStorage({ [themeStorageKey]: "nope" })),
    ).toBe("system");
    expect(readThemePreference(memoryStorage())).toBe("system");
  });

  it("treats a throwing storage as system", () => {
    expect(
      readThemePreference({
        getItem() {
          throw new Error("blocked");
        },
      }),
    ).toBe("system");
  });

  it("writes forced themes and clears system back to the OS", () => {
    const storage = memoryStorage({ [themeStorageKey]: "dark" });

    writeThemePreference(storage, "light");
    expect(storage.getItem(themeStorageKey)).toBe("light");

    writeThemePreference(storage, "dark");
    expect(storage.getItem(themeStorageKey)).toBe("dark");

    writeThemePreference(storage, "system");
    expect(storage.getItem(themeStorageKey)).toBeNull();
  });

  it("ignores a throwing write", () => {
    const blocked: Pick<Storage, "setItem" | "removeItem"> = {
      setItem() {
        throw new Error("blocked");
      },
      removeItem() {
        throw new Error("blocked");
      },
    };

    expect(() => writeThemePreference(blocked, "dark")).not.toThrow();
    expect(() => writeThemePreference(blocked, "system")).not.toThrow();
  });

  it("applies and clears the root data-theme attribute", () => {
    const root = document.documentElement;

    applyThemePreference(root, "dark");
    expect(root.dataset.theme).toBe("dark");

    applyThemePreference(root, "light");
    expect(root.dataset.theme).toBe("light");

    applyThemePreference(root, "system");
    expect(root.dataset.theme).toBeUndefined();
  });

  it("resolves system from the OS and keeps an explicit choice", () => {
    expect(resolveThemeAppearance("system", false)).toBe("light");
    expect(resolveThemeAppearance("system", true)).toBe("dark");
    expect(resolveThemeAppearance("light", true)).toBe("light");
    expect(resolveThemeAppearance("dark", false)).toBe("dark");
  });

  it("toggles between light and dark", () => {
    expect(nextThemePreference("light")).toBe("dark");
    expect(nextThemePreference("dark")).toBe("light");
  });

  it("boots light and dark from storage before paint", () => {
    expect(themeBootScript).toContain(themeStorageKey);
    expect(themeBootScript).toContain('t==="light"');
    expect(themeBootScript).toContain('t==="dark"');
    expect(themeBootScript).toContain("document.documentElement.dataset.theme=t");
  });
});
