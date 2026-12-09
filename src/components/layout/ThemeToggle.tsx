"use client";

import { Icon } from "@/components/ui/Icons";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

/**
 * Switches between light and dark mode and remembers the choice.
 * Both icons are always rendered; CSS shows the right one for the current theme.
 */
export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Storage can be unavailable (e.g. private browsing). The toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.button}
      aria-label="Switch between light and dark mode"
      title="Switch theme"
    >
      <Icon name="moon" className={styles.moon} />
      <Icon name="sun" className={styles.sun} />
    </button>
  );
}
