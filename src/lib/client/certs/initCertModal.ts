import { openCertModal } from './openCertModal';
import { toggleCertZoom } from './toggleCertZoom';
import type { CertModalState } from './certModalTypes';

/**
 * Connects `[data-cert-trigger]` buttons on /about to the `<dialog data-cert-modal>` viewer.
 * Safe to call on every `astro:page-load`.
 */
export function initCertModal(): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-cert-modal]');
  const triggers = [...document.querySelectorAll<HTMLButtonElement>('[data-cert-trigger]')];
  if (!dialog || triggers.length === 0) return;

  const state: CertModalState = {
    dialog,
    title: dialog.querySelector('[data-cert-modal-title]') as HTMLElement,
    meta: dialog.querySelector('[data-cert-modal-meta]') as HTMLElement,
    stage: dialog.querySelector('[data-cert-modal-stage]') as HTMLElement,
    image: dialog.querySelector('[data-cert-modal-image]') as HTMLImageElement,
    zoomButton: dialog.querySelector('[data-cert-modal-zoom]') as HTMLButtonElement,
    pdfLink: dialog.querySelector('[data-cert-modal-pdf]') as HTMLAnchorElement,
    verifyLink: dialog.querySelector('[data-cert-modal-verify]') as HTMLAnchorElement,
    opener: null,
  };

  triggers.forEach((trigger) => {
    if (trigger.dataset.certBound === 'true') return;
    trigger.dataset.certBound = 'true';
    trigger.addEventListener('click', () => {
      openCertModal(
        state,
        {
          title: trigger.dataset.certTitle ?? '',
          meta: trigger.dataset.certMeta ?? '',
          imageSrc: trigger.dataset.certImage ?? '',
          imageAlt: trigger.dataset.certAlt ?? '',
          width: Number(trigger.dataset.certWidth) || 1600,
          height: Number(trigger.dataset.certHeight) || 1236,
          pdfUrl: trigger.dataset.certPdf ?? '',
          verifyUrl: trigger.dataset.certVerify ?? '',
        },
        trigger,
      );
    });
  });

  if (dialog.dataset.certBound === 'true') return;
  dialog.dataset.certBound = 'true';

  dialog.querySelector('[data-cert-modal-close]')?.addEventListener('click', () => dialog.close());
  state.zoomButton.addEventListener('click', () => toggleCertZoom(state));
  state.image.addEventListener('click', () => toggleCertZoom(state));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (state.opener?.isConnected) state.opener.focus();
    state.opener = null;
  });
}
