import { copyText } from './copyText';

/** Wires `[data-copy]` buttons to copy their value and temporarily show "Copied" feedback. */
export function initCopyButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy]');
  const timers = new WeakMap<HTMLButtonElement, number>();

  buttons.forEach((button) => {
    if (button.dataset.copyBound === 'true') return;
    button.dataset.copyBound = 'true';
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      const ok = await copyText(value);
      if (!ok) return;

      const label = button.querySelector<HTMLElement>('[data-copy-label]');
      const status = button.querySelector<HTMLElement>('[data-copy-status]');
      const original = label?.dataset.defaultLabel ?? label?.textContent ?? 'Copy';

      if (label && !label.dataset.defaultLabel) {
        label.dataset.defaultLabel = original;
      }

      button.dataset.copied = 'true';
      if (label) label.textContent = 'Copied';
      if (status) status.textContent = `Copied ${value} to clipboard`;

      const existing = timers.get(button);
      if (existing) window.clearTimeout(existing);

      const timeout = window.setTimeout(() => {
        delete button.dataset.copied;
        if (label) label.textContent = original;
        if (status) status.textContent = '';
        timers.delete(button);
      }, 2000);

      timers.set(button, timeout);
    });
  });
}
