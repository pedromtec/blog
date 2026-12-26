export const themeStorageKey = "blog-theme";

export const themePreferences = ["system", "light", "dark"] as const;

export type ThemePreference = (typeof themePreferences)[number];

export type ThemeAppearance = "light" | "dark";

export const themeLabels = {
  light: "Tema claro",
  dark: "Tema escuro",
} as const;

export const themeToggleLabels = {
  light: "Ativar tema escuro",
  dark: "Ativar tema claro",
} as const;

export function isThemePreference(
  value: string | null | undefined,
): value is ThemePreference {
  return themePreferences.some((preference) => preference === value);
}

export function readThemePreference(
  storage: Pick<Storage, "getItem">,
): ThemePreference {
  try {
    const value = storage.getItem(themeStorageKey);
    return isThemePreference(value) ? value : "system";
  } catch {
    return "system";
  }
}

export function writeThemePreference(
  storage: Pick<Storage, "setItem" | "removeItem">,
  preference: ThemePreference,
): void {
  try {
    if (preference === "system") {
      storage.removeItem(themeStorageKey);
      return;
    }

    storage.setItem(themeStorageKey, preference);
  } catch {
    return;
  }
}

export function applyThemePreference(
  root: HTMLElement,
  preference: ThemePreference,
): void {
  if (preference === "system") {
    delete root.dataset.theme;
    return;
  }

  root.dataset.theme = preference;
}

export function resolveThemeAppearance(
  preference: ThemePreference,
  prefersDark: boolean,
): ThemeAppearance {
  if (preference === "light" || preference === "dark") {
    return preference;
  }

  return prefersDark ? "dark" : "light";
}

export function nextThemePreference(
  appearance: ThemeAppearance,
): ThemeAppearance {
  return appearance === "dark" ? "light" : "dark";
}

export const themeBootScript = `(function(){try{var t=localStorage.getItem("${themeStorageKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})();`;
