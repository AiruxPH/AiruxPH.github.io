/** Maps a project category to its Iconify icon (used on placeholder covers and chips). */
export function getCategoryIcon(category: string): string {
  switch (category) {
    case 'Games':
      return 'lucide:gamepad-2';
    case 'AI':
      return 'lucide:scan-eye';
    default:
      return 'lucide:globe';
  }
}
