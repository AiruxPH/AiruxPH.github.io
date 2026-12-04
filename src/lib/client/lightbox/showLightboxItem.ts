import type { LightboxState } from './lightboxTypes';

/** Renders the item at `index` (wrapping around) into the lightbox image and counter. */
export function showLightboxItem(state: LightboxState, index: number): void {
  const total = state.items.length;
  state.index = ((index % total) + total) % total;
  const item = state.items[state.index];
  state.image.src = item.src;
  state.image.alt = item.alt;
  state.image.width = item.width;
  state.image.height = item.height;
  state.counter.textContent = `${state.index + 1} / ${total}`;
}
