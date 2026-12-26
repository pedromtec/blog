import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";
import {
  nextThemePreference,
  resolveThemeAppearance,
  themeLabels,
  themeToggleLabels,
  type ThemeAppearance,
  type ThemePreference,
} from "./theme";
import styles from "./ThemeToggle.module.css";

export type ThemeToggleProps = {
  preference: ThemePreference;
  onPreferenceChange: (next: ThemePreference) => void;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "onChange">;

function usePrefersDark(): boolean {
  const [prefersDark, setPrefersDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      setPrefersDark(media.matches);
    };

    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return prefersDark;
}

export function ThemeToggle({
  preference,
  onPreferenceChange,
  className,
  ...props
}: ThemeToggleProps) {
  const appearance: ThemeAppearance = resolveThemeAppearance(
    preference,
    usePrefersDark(),
  );

  return (
    <button
      type="button"
      className={cx(styles.toggle, className)}
      aria-label={`${themeLabels[appearance]}. ${themeToggleLabels[appearance]}`}
      {...props}
      onClick={() => {
        onPreferenceChange(nextThemePreference(appearance));
      }}
    >
      <Icon name={appearance === "dark" ? "moon" : "sun"} />
      {themeLabels[appearance]}
    </button>
  );
}
