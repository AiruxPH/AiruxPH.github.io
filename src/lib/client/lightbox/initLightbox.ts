import { bindSwipe } from './bindSwipe';
import { handleLightboxClose } from './handleLightboxClose';
import { openLightbox } from './openLightbox';
import { stepLightbox } from './stepLightbox';
import type { LightboxItem, LightboxState } from './lightboxTypes';

/**
 * Connects gallery thumbnails ([data-lightbox-index]) to the <dialog data-lightbox>.
 * Native <dialog> provides the focus trap and Escape-to-close; we add arrows, swipe and backdrop click.
 */
export function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-lightbox]');
  const triggers = [...document.querySelectorAll<HTMLButtonElement>('[data-lightbox-index]')];
  if (!dialog || triggers.length === 0 || dialog.dataset.lightboxBound === 'true') return;
  dialog.dataset.lightboxBound = 'true';

  const items: LightboxItem[] = triggers.map((trigger) => ({
    src: trigger.dataset.full ?? '',
    alt: trigger.dataset.alt ?? '',
    width: Number(trigger.dataset.width),
    height: Number(trigger.dataset.height),
  }));

  const state: LightboxState = {
    dialog,
    image: dialog.querySelector('[data-lightbox-image]') as HTMLImageElement,
    counter: dialog.querySelector('[data-lightbox-counter]') as HTMLElement,
    items,
    index: 0,
    opener: null,
  };

  triggers.forEach((trigger, index) => trigger.addEventListener('click', () => openLightbox(state, index, trigger)));
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => stepLightbox(state, -1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => stepLightbox(state, 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => handleLightboxClose(state));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') stepLightbox(state, 1);
    else if (event.key === 'ArrowLeft') stepLightbox(state, -1);
  });

  // Clicking the dimmed backdrop (the dialog element itself, not its content) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  bindSwipe(dialog, (direction) => stepLightbox(state, direction));
}
