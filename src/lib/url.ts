/**
 * Prefix an internal path with the site's base path (set by `base` in astro.config.mjs).
 * The site is served from https://prishajude.github.io/resume/, so '/projects/' → '/resume/projects/'.
 * Always use this for internal links and files in /public.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : `/${path}`);
}
