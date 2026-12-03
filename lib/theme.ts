"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, themeColors, type Theme } from "./theme-script";

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Current theme, kept in sync with <html data-theme>. Server render assumes light. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return () => mo.disconnect();
    },
    read,
    () => "light",
  );
}

export function setTheme(next: Theme) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next]);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Cross-fade the page where View Transitions are supported.
  if (!reduce && "startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}
