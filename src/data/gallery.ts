import type { ImageMetadata } from 'astro';
import { compareByFilenameNumber } from '@/lib/utils/compareByFilenameNumber';

export type GalleryPhoto = { src: ImageMetadata; alt: string };

// Eagerly import every image in the gallery folder so new photos are picked up automatically.
const modules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export const galleryPhotos: GalleryPhoto[] = Object.keys(modules)
  .sort(compareByFilenameNumber)
  .map((path, index) => ({ src: modules[path].default, alt: `Gallery photo ${index + 1} of Randy` }));
