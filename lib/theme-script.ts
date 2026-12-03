// Shared by the server layout (inline <head> script) and the client switch.

export type Theme = "light" | "dark";
export const THEME_KEY = "theme";
export const themeColors: Record<Theme, string> = { light: "#f5f5f7", dark: "#000000" };

/**
 * Runs in <head> before first paint (see app/layout.tsx): applies the saved theme so a
 * dark-mode visitor never sees a flash of light. Light is the default when nothing is saved.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="dark"&&t!=="light")t="light";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"${themeColors.dark}":"${themeColors.light}")}catch(e){}})()`;
