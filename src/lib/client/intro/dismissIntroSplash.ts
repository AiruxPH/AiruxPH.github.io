import { INTRO_EXIT_MS, INTRO_STORAGE_KEY } from './introConstants';

/** Lifts the boot splash curtain, marks it seen for the session, and restores scroll. */
export function dismissIntroSplash(): void {
  if (document.documentElement.dataset.intro !== 'active') return;
  document.documentElement.dataset.intro = 'leaving';

  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    /* sessionStorage unavailable */
  }

  window.setTimeout(() => {
    delete document.documentElement.dataset.intro;
    document.documentElement.style.overflow = '';
    const splash = document.querySelector<HTMLElement>('[data-intro-splash]');
    if (splash) {
      splash.classList.remove('is-playing');
      splash.setAttribute('aria-hidden', 'true');
    }
  }, INTRO_EXIT_MS);
}
