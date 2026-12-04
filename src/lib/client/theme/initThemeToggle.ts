import { applyTheme } from './applyTheme';
import { getStoredTheme } from './getStoredTheme';
import { getSystemTheme } from './getSystemTheme';
import type { Theme } from './themeConstants';

/** Wires up theme toggle buttons and follows system changes until the visitor picks a theme. */
export function initThemeToggle(): void {
  const current = (document.documentElement.dataset.theme as Theme | undefined) ?? getStoredTheme() ?? getSystemTheme();
  applyTheme(current);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next: Theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
    });
  });

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
    if (!getStoredTheme()) applyTheme(event.matches ? 'light' : 'dark');
  });
}
