/**
 * Shows only cards whose data-category matches `category` ("All" shows every card).
 * Returns the number of visible cards.
 */
export function filterProjectCards(cards: HTMLElement[], category: string): number {
  let visible = 0;
  for (const card of cards) {
    const match = category === 'All' || card.dataset.category === category;
    card.hidden = !match;
    if (match) visible += 1;
  }
  return visible;
}
