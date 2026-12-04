import { getCollection, type CollectionEntry } from 'astro:content';

/** Returns all projects sorted by their `order` front-matter field (ascending). */
export async function getSortedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}
