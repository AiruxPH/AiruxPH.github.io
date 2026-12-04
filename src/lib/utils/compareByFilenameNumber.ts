/** Extracts the first number in a path/filename (e.g. "img10.jpg" → 10). Returns 0 when none. */
const firstNumber = (value: string): number => Number(value.match(/(\d+)/)?.[1] ?? 0);

/** Comparator that sorts paths naturally by the first number in their name (img2 < img10). */
export function compareByFilenameNumber(a: string, b: string): number {
  return firstNumber(a) - firstNumber(b);
}
