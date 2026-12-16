import { dismissIntroSplash } from './dismissIntroSplash';
import { INTRO_DURATION_MS } from './introConstants';

let activeTimer: number | null = null;
let cleanupSkip: (() => void) | null = null;

/**
 * Plays the terminal boot splash animation and dismisses it automatically (or on click / Esc).
 * Pass `force = true` when replaying via the interactive terminal `intro` command.
 */
export function playIntroSplash(force = false): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!force && reducedMotion) {
    delete document.documentElement.dataset.intro;
    return;
  }

  const splash = document.querySelector<HTMLElement>('[data-intro-splash]');
  if (!splash) {
    delete document.documentElement.dataset.intro;
    return;
  }

  if (activeTimer) window.clearTimeout(activeTimer);
  if (cleanupSkip) cleanupSkip();

  // Reset CSS animations cleanly on replay.
  splash.classList.remove('is-playing');
  void splash.offsetWidth;
  splash.classList.add('is-playing');
  splash.setAttribute('aria-hidden', 'false');

  document.documentElement.dataset.intro = 'active';
  document.documentElement.style.overflow = 'hidden';

  const finish = () => {
    if (activeTimer) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
    if (cleanupSkip) {
      cleanupSkip();
      cleanupSkip = null;
    }
    dismissIntroSplash();
  };

  const onClick = () => finish();
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      finish();
    }
  };

  splash.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeyDown);
  cleanupSkip = () => {
    splash.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeyDown);
  };

  activeTimer = window.setTimeout(finish, INTRO_DURATION_MS);
}
