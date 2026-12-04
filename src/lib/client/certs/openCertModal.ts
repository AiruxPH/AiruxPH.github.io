import type { CertModalState, CertPayload } from './certModalTypes';

/** Populates the certificate modal and opens it, remembering the opener for focus return. */
export function openCertModal(state: CertModalState, payload: CertPayload, opener: HTMLElement | null): void {
  state.opener = opener;
  state.title.textContent = payload.title;
  state.meta.textContent = payload.meta;
  state.image.src = payload.imageSrc;
  state.image.alt = payload.imageAlt;
  state.image.width = payload.width;
  state.image.height = payload.height;
  state.pdfLink.href = payload.pdfUrl;

  if (payload.verifyUrl) {
    state.verifyLink.href = payload.verifyUrl;
    state.verifyLink.hidden = false;
  } else {
    state.verifyLink.hidden = true;
  }

  state.stage.classList.remove('is-zoomed');
  state.zoomButton.setAttribute('aria-pressed', 'false');
  state.dialog.showModal();
  document.documentElement.style.overflow = 'hidden';
}
