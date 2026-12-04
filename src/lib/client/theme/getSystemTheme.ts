import type { Theme } from './themeConstants';

/** Resolves the system colour-scheme preference. */
export function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
