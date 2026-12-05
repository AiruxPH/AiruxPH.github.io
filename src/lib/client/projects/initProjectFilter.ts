import { filterProjectCards } from './filterProjectCards';
import { syncCategoryParam } from './syncCategoryParam';

/**
 * Progressive enhancement for the projects page: reveals the filter chips,
 * applies the ?category= param on load, and announces result counts.
 */
export function initProjectFilter(): void {
  const group = document.querySelector<HTMLElement>('[data-project-filter]');
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project-grid] > [data-category]')];
  const status = document.querySelector<HTMLElement>('[data-project-count]');
  if (!group || cards.length === 0) return;

  const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const valid = new Set(buttons.map((button) => button.dataset.filter ?? 'All'));

  const select = (category: string, updateUrl: boolean) => {
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    const count = filterProjectCards(cards, category);
    if (status) status.textContent = `${count} project${count === 1 ? '' : 's'}`;
    if (updateUrl) syncCategoryParam(category);
  };

  if (group.dataset.filterBound !== 'true') {
    group.dataset.filterBound = 'true';
    buttons.forEach((button) => button.addEventListener('click', () => select(button.dataset.filter ?? 'All', true)));
  }

  const initial = new URLSearchParams(window.location.search).get('category');
  select(initial && valid.has(initial) ? initial : 'All', false);
  group.hidden = false;
}
