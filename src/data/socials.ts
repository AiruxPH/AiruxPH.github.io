export type Social = {
  label: string;
  handle: string;
  /** Iconify icon name. */
  icon: string;
  /** Link target. Omitted for handle-only platforms (e.g. Discord). */
  href?: string;
};

export const emails: string[] = ['randythegreat000@gmail.com', 'anecitorandy.calunodjr@gmail.com'];

export const socials: Social[] = [
  { label: 'GitHub', handle: 'AiruxPH', icon: 'simple-icons:github', href: 'https://github.com/AiruxPH' },
  { label: 'ORCID', handle: '0009-0003-7811-0429', icon: 'simple-icons:orcid', href: 'https://orcid.org/0009-0003-7811-0429' },
  { label: 'Figma', handle: '@airuxph', icon: 'simple-icons:figma', href: 'https://www.figma.com/@airuxph' },
  { label: 'Facebook', handle: 'Randy Calunod Jr.', icon: 'simple-icons:facebook', href: 'https://www.facebook.com/randythegreat000' },
  { label: 'Instagram', handle: 'itsmerandythegreat', icon: 'simple-icons:instagram', href: 'https://www.instagram.com/itsmerandythegreat' },
  { label: 'TikTok', handle: '@airuxph', icon: 'simple-icons:tiktok', href: 'https://www.tiktok.com/@airuxph' },
  { label: 'Discord', handle: 'randythegreat', icon: 'simple-icons:discord' },
];
