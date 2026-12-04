import { THEME_STORAGE_KEY, type Theme } from './themeConstants';

/** Returns the saved theme, or null if the visitor never chose one (or storage is blocked). */
export function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}
