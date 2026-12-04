/** Core site / identity information used across pages and SEO. */
export const site = {
  name: 'Anecito Randy E. Calunod Jr.',
  shortName: 'Randy Calunod',
  handle: 'AiruxPH',
  role: 'Information Technology Student',
  tagline: 'I build efficient, user-centric web apps, games and experiments.',
  course: 'Bachelor of Science in Information Technology',
  year: '3rd Year College',
  location: 'Ozamiz City, Misamis Occidental, Philippines',
  motto: 'Nothing is impossible.',
  url: 'https://airuxph.github.io',
  description:
    'Portfolio of Anecito Randy E. Calunod Jr., an IT student from Ozamiz City building web apps, games and AI experiments.',
} as const;

export type NavItem = { label: string; href: string };

/** Primary navigation, in display order. */
export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];
