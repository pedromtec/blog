import {
  applyThemePreference,
  readThemePreference,
  ThemeToggle,
  writeThemePreference,
  type ThemePreference,
} from "@blog/ui";
import { useLayoutEffect, useSyncExternalStore } from "react";

const listenersKey = "__blogThemeListeners";

type ThemeWindow = Window & {
  [listenersKey]?: Set<() => void>;
};

function themeListeners(): Set<() => void> {
  const view = window as ThemeWindow;
  const existing = view[listenersKey];
  if (existing) {
    return existing;
  }

  const listeners = new Set<() => void>();
  view[listenersKey] = listeners;
  return listeners;
}

function emitThemeChange() {
  for (const listener of themeListeners()) {
    listener();
  }
}

function subscribe(onStoreChange: () => void) {
  themeListeners().add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    themeListeners().delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot(): ThemePreference {
  return readThemePreference(window.localStorage);
}

function getServerSnapshot(): ThemePreference {
  return "system";
}

export function SiteThemeToggle({ className }: { className?: string }) {
  const preference = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useLayoutEffect(() => {
    applyThemePreference(document.documentElement, preference);
  }, [preference]);

  function onPreferenceChange(next: ThemePreference) {
    writeThemePreference(window.localStorage, next);
    applyThemePreference(document.documentElement, next);
    queueMicrotask(emitThemeChange);
  }

  return (
    <ThemeToggle
      className={className}
      preference={preference}
      onPreferenceChange={onPreferenceChange}
    />
  );
}
