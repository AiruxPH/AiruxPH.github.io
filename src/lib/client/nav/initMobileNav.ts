let globalNavBound = false;

/** Toggles the mobile navigation drawer; closes on link click, Escape, or when resizing to desktop. */
export function initMobileNav(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const setOpen = (open: boolean) => {
    const activeButton = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
    const activeNav = document.getElementById('site-nav');
    if (!activeButton || !activeNav) return;
    activeButton.setAttribute('aria-expanded', String(open));
    activeNav.dataset.open = String(open);
    document.body.classList.toggle('nav-open', open);
  };

  setOpen(false);

  if (button.dataset.navBound !== 'true') {
    button.dataset.navBound = 'true';
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  }

  if (!globalNavBound) {
    globalNavBound = true;
    document.addEventListener('keydown', (event) => {
      const currentBtn = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
      if (event.key === 'Escape' && currentBtn?.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        currentBtn.focus();
      }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }
}
