import type { ImageMetadata } from 'astro';
import ccnaItnCertificate from '@/assets/certifications/ccna-itn-certificate.png';
import ccnaSrweCertificate from '@/assets/certifications/ccna-srwe-certificate.png';

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  institution?: string;
  date: string;
  certId?: string;
  description: string;
  certificateImage: ImageMetadata;
  pdfUrl: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: 'ccna-srwe',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    institution: 'Misamis University',
    date: '24 Nov 2026',
    certId: 'c794d696-d82d-4ad0-857f-599393a6c2f0',
    description: 'VLANs, inter-VLAN routing, STP, EtherChannel, DHCP, wireless LANs and switch security.',
    certificateImage: ccnaSrweCertificate,
    pdfUrl: '/certificates/ccna-switching-routing-wireless-essentials.pdf',
  },
  {
    id: 'ccna-itn',
    title: 'CCNAv7: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    date: '13 Jan 2025',
    description: 'Network fundamentals, IPv4/IPv6 addressing, Ethernet, switching and basic router configuration.',
    certificateImage: ccnaItnCertificate,
    pdfUrl: '/certificates/ccna-introduction-to-networks.pdf',
    verifyUrl: 'https://www.credly.com/badges/6779285f-4386-4978-877a-75171593580b/',
  },
];
