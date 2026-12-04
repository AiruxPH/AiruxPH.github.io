import { showLightboxItem } from './showLightboxItem';
import type { LightboxState } from './lightboxTypes';

/** Moves the lightbox forward (+1) or backward (-1). */
export function stepLightbox(state: LightboxState, direction: 1 | -1): void {
  showLightboxItem(state, state.index + direction);
}
