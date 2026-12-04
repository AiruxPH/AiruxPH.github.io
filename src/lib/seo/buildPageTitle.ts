import { site } from '@/data/site';

/** Builds a `<title>`: "Page | Site name", or just the site name on the home page. */
export function buildPageTitle(pageTitle?: string): string {
  return pageTitle ? `${pageTitle} | ${site.shortName}` : `${site.name} | ${site.role}`;
}
