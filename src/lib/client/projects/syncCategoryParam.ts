/** Reflects the active category in the URL (?category=Web) without adding history entries. */
export function syncCategoryParam(category: string): void {
  const url = new URL(window.location.href);
  if (category === 'All') url.searchParams.delete('category');
  else url.searchParams.set('category', category);
  history.replaceState(null, '', url);
}
