export type LightboxItem = { src: string; alt: string; width: number; height: number };

/** Shared lightbox state, created once by initLightbox and passed to each helper. */
export type LightboxState = {
  dialog: HTMLDialogElement;
  image: HTMLImageElement;
  counter: HTMLElement;
  items: LightboxItem[];
  index: number;
  opener: HTMLElement | null;
};
