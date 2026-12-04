export type CertModalState = {
  dialog: HTMLDialogElement;
  title: HTMLElement;
  meta: HTMLElement;
  stage: HTMLElement;
  image: HTMLImageElement;
  zoomButton: HTMLButtonElement;
  pdfLink: HTMLAnchorElement;
  verifyLink: HTMLAnchorElement;
  opener: HTMLElement | null;
};

export type CertPayload = {
  title: string;
  meta: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  pdfUrl: string;
  verifyUrl: string;
};
