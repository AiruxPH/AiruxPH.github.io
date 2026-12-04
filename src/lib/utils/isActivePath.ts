/** True when `href` is the current route or (for non-root links) a parent of it. */
export function isActivePath(currentPath: string, href: string): boolean {
  const normalise = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);
  const current = normalise(currentPath);
  const target = normalise(href);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
