import { site } from '@/data/site';
import { socials } from '@/data/socials';

/** Builds the schema.org Person JSON-LD object for structured data. */
export function buildPersonSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.handle,
    jobTitle: site.role,
    url: site.url,
    address: { '@type': 'PostalAddress', addressLocality: 'Ozamiz City', addressRegion: 'Misamis Occidental', addressCountry: 'PH' },
    sameAs: socials.flatMap((social) => (social.href ? [social.href] : [])),
  };
}
