import { playIntroSplash } from './playIntroSplash';

/** Starts the boot splash on initial load only when IntroScript marked it active. */
export function initIntroSplash(): void {
  if (document.documentElement.dataset.intro === 'active') {
    playIntroSplash(false);
  }
}
