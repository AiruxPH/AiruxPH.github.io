import { showLightboxItem } from './showLightboxItem';
import type { LightboxState } from './lightboxTypes';

/** Opens the modal lightbox at `index`, remembering which element opened it for focus return. */
export function openLightbox(state: LightboxState, index: number, opener: HTMLElement | null): void {
  state.opener = opener;
  showLightboxItem(state, index);
  state.dialog.showModal();
  document.documentElement.style.overflow = 'hidden';
}
