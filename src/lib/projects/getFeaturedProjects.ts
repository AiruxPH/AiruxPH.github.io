import type { CollectionEntry } from 'astro:content';
import { getSortedProjects } from './getSortedProjects';

/** Returns projects flagged `featured: true`, in display order, capped at `limit`. */
export async function getFeaturedProjects(limit = 3): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getSortedProjects();
  return projects.filter((project) => project.data.featured).slice(0, limit);
}
