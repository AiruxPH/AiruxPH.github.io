import type { CollectionEntry } from 'astro:content';

/** Returns the unique project categories, in first-seen order. */
export function getProjectCategories(projects: CollectionEntry<'projects'>[]): string[] {
  return [...new Set(projects.map((project) => project.data.category))];
}
