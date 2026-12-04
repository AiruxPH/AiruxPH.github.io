export type SkillGroup = {
  name: string;
  /** Iconify icon name (lucide set). */
  icon: string;
  items: string[];
};

/** Technical skills grouped by category. */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Programming',
    icon: 'lucide:code-xml',
    items: ['Java', 'Python', 'JavaScript', 'PHP', 'SQL', 'Dart', 'Assembly'],
  },
  {
    name: 'Web & Mobile',
    icon: 'lucide:monitor-smartphone',
    items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'Flutter', 'Flame'],
  },
  {
    name: 'Data & AI',
    icon: 'lucide:brain-circuit',
    items: ['MySQL', 'MariaDB', 'Image Processing', 'MediaPipe', 'Roboflow', 'Prompt Engineering', 'Generative AI', 'LLM Optimization'],
  },
  {
    name: 'Tools & Systems',
    icon: 'lucide:wrench',
    items: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'Figma', 'Proteus', 'Cisco Networking', 'Windows', 'Android'],
  },
];
