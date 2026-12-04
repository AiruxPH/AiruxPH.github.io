import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;
export type Neighbours = { previous?: Project; next?: Project };

/** Finds the previous and next projects around `id` in an already-sorted list. */
export function getAdjacentProjects(projects: Project[], id: string): Neighbours {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return {};
  return { previous: projects[index - 1], next: projects[index + 1] };
}
