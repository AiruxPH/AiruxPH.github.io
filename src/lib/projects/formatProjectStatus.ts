/** Human-readable label for a project status value. */
export function formatProjectStatus(status: 'live' | 'in-progress' | 'archived'): string {
  if (status === 'in-progress') return 'In progress';
  if (status === 'archived') return 'Archived';
  return 'Live';
}
