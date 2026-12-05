import type { CertModalState } from './certModalTypes';

/** Toggles zoomed state on the certificate image stage and updates aria-pressed. */
export function toggleCertZoom(state: CertModalState): void {
  const zoomed = state.stage.classList.toggle('is-zoomed');
  state.zoomButton.setAttribute('aria-pressed', String(zoomed));
}
