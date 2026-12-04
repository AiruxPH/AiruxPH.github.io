/** Calls `onSwipe(-1 | 1)` for horizontal swipes on `element` longer than `threshold` px. */
export function bindSwipe(element: HTMLElement, onSwipe: (direction: 1 | -1) => void, threshold = 50): void {
  let startX: number | null = null;
  let startY = 0;

  element.addEventListener(
    'touchstart',
    (event) => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    },
    { passive: true },
  );

  element.addEventListener(
    'touchend',
    (event) => {
      if (startX === null) return;
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) onSwipe(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
