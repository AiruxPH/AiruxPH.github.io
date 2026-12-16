export type Publication = {
  id: string;
  title: string;
  authors: string[];
  orcid: { id: string; url: string };
  venue: string;
  venueShort: string;
  volumeIssue: string;
  articleNumber: number;
  pages: string;
  issn: string;
  license: string;
  doi: string;
  doiUrl: string;
  articleUrl: string;
  pdfUrl: string;
  issueUrl: string;
  highlight: string;
  citation: string;
  projectSlug?: string;
};

export const publications: Publication[] = [
  {
    id: 'freshkeep-ijetrm-2026',
    title: 'FreshKeep: Development and Evaluation of a Mobile-Based Household Food Inventory and Waste Tracking System',
    authors: ['Anecito Randy E. Calunod Jr.', 'Princess Joy S. Macalisang'],
    orcid: { id: '0009-0003-7811-0429', url: 'https://orcid.org/0009-0003-7811-0429' },
    venue: 'International Journal of Engineering Technology Research & Management (IJETRM)',
    venueShort: 'IJETRM',
    volumeIssue: 'Volume 10, Issue 12 · December 2026',
    articleNumber: 11,
    pages: 'pp. 125–137',
    issn: '2456-9348',
    license: 'CC BY 4.0',
    doi: '10.5281/zenodo.25202454',
    doiUrl: 'https://doi.org/10.5281/zenodo.25202454',
    articleUrl: 'https://ijetrm.com/paper-detail/4300/',
    pdfUrl: 'https://ijetrm.com/issues/files/ubndsecx-FRESHKEEP-10122611.pdf',
    issueUrl: 'https://ijetrm.com/issue/?volume=December~2026',
    highlight: 'ISO/IEC 25010 (n = 31): 4.58 / 5.00 Strongly Agree · 55 Android device checks',
    citation:
      'A. R. E. Calunod Jr. and P. J. S. Macalisang, "FreshKeep: Development and Evaluation of a Mobile-Based Household Food Inventory and Waste Tracking System," International Journal of Engineering Technology Research & Management (IJETRM), vol. 10, no. 12, art. 11, pp. 125-137, Dec. 2026, doi: 10.5281/zenodo.25202454.',
    projectSlug: 'freshkeep',
  },
];
