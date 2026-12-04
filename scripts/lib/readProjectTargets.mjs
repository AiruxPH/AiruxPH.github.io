import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Reads all project Markdown files and returns `{ slug, live }` entries
 * for projects that define a `live:` URL in their frontmatter.
 */
export async function readProjectTargets(projectsDir) {
  const files = await readdir(projectsDir);
  const targets = [];

  for (const file of files) {
    if (!file.endsWith('.md')) continue;
    const raw = await readFile(path.join(projectsDir, file), 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!frontmatter) continue;

    const live = frontmatter.match(/^live:\s*(\S+)/m)?.[1]?.replace(/^['"]|['"]$/g, '');
    if (!live) continue;

    targets.push({ slug: file.replace(/\.md$/, ''), live });
  }

  return targets;
}
