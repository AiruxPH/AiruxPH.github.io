import type { LightboxState } from './lightboxTypes';

/** Restores page scroll and returns focus to the thumbnail that opened the lightbox. Runs on dialog "close". */
export function handleLightboxClose(state: LightboxState): void {
  document.documentElement.style.overflow = '';
  if (state.opener?.isConnected) state.opener.focus();
  state.opener = null;
}
