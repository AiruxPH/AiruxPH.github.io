import type { ImageMetadata } from 'astro';
import ccnaBadge from '@/assets/certifications/ccna-introduction-to-networks.png';

export type Certification = {
  title: string;
  issuer: string;
  description: string;
  url: string;
  badge: ImageMetadata;
};

export const certifications: Certification[] = [
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    description: 'Network fundamentals, IP addressing, Ethernet, switching and basic router configuration.',
    url: 'https://www.credly.com/badges/6779285f-4386-4978-877a-75171593580b/',
    badge: ccnaBadge,
  },
];
