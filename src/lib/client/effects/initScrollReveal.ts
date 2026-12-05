/**
 * Reveals `[data-reveal]` sections as they enter the viewport.
 * Falls back to immediate visibility when IntersectionObserver is unavailable or reduced motion is preferred.
 */
export function initScrollReveal(): void {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (targets.length === 0) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) observer.observe(el);
  });
}
