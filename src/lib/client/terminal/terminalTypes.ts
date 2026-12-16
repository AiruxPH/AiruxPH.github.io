export type TerminalProject = {
  id: string;
  title: string;
  category: string;
  summary: string;
};

export type TerminalCert = {
  title: string;
  date: string;
  issuer: string;
};

export type TerminalPub = {
  title: string;
  venueShort: string;
  volumeIssue: string;
  doiUrl: string;
  articleUrl: string;
};

export type TerminalData = {
  name: string;
  handle: string;
  role: string;
  course: string;
  year: string;
  location: string;
  motto: string;
  skills: { name: string; items: string[] }[];
  projects: TerminalProject[];
  certs: TerminalCert[];
  pubs: TerminalPub[];
  emails: string[];
  socials: { label: string; handle: string }[];
};

export type TerminalLine = {
  text?: string;
  html?: string;
  tone?: 'accent' | 'muted' | 'error';
};

export type TerminalCommandResult = {
  clear?: boolean;
  navigateTo?: string;
  lines: TerminalLine[];
};
