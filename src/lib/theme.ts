/**
 * Light/dark mode.
 *
 * The chosen theme is saved in the browser (localStorage) under this key.
 * The colors for each theme live in src/styles/theme.css.
 */
export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in the browser before the page is drawn, so there's no flash of the
 * wrong theme. It uses the visitor's saved choice, or their system setting
 * if they haven't chosen yet. Added to <head> in src/app/layout.tsx.
 */
export const themeScript = `(function () {
  try {
    var theme = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {}
})();`;
