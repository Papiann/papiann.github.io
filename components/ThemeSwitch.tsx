"use client";

import { useEffect } from "react";
import { setTheme, useTheme } from "@/lib/theme";
import { themeColors } from "@/lib/theme-script";
import { Icon } from "./Icons";

/** Light/dark switch in the nav. The knob position comes from CSS ([data-theme]), so it is right before hydration. */
export function ThemeSwitch() {
  const theme = useTheme();
  const dark = theme === "dark";
  // Keep the browser UI colour in step (the head script may run before Next inserts the meta tag).
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  }, [theme]);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      className="theme-switch glass"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <span className="knob" aria-hidden="true">
        <Icon name="sun" className="icon sun" />
        <Icon name="moon" className="icon moon" />
      </span>
    </button>
  );
}
