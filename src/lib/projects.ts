import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Newest first. */
export async function allProjects(): Promise<Project[]> {
  const items = await getCollection('projects');
  return items.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.featuredOrder - b.data.featuredOrder);
}

export async function featuredProjects(): Promise<Project[]> {
  return (await getCollection('projects', (p) => p.data.featured)).sort((a, b) => a.data.featuredOrder - b.data.featuredOrder);
}

export const evidenceLabel = {
  reproduced: 'Re-run & reproduced',
  report: 'From project report',
  tool: 'Tool-reported estimate',
  model: 'Analytical model',
} as const;
