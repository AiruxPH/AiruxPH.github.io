import path from 'node:path';
import { chromium } from 'playwright';
import { readProjectTargets } from './lib/readProjectTargets.mjs';
import { captureScreenshot } from './lib/captureScreenshot.mjs';

const projectsDir = path.resolve('src/content/projects');
const previewsDir = path.resolve('src/assets/project-previews');

const targets = await readProjectTargets(projectsDir);
if (targets.length === 0) {
  console.log('No projects with a live URL found.');
  process.exit(0);
}

const browser = await chromium.launch();
const page = await browser.newPage();

let failed = 0;
for (const { slug, live } of targets) {
  const outputPath = path.join(previewsDir, `${slug}.png`);
  try {
    console.log(`Capturing ${slug} (${live})...`);
    await captureScreenshot(page, live, outputPath);
    console.log(`Saved ${outputPath}`);
  } catch (error) {
    failed += 1;
    console.warn(`Failed to capture ${slug}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

await browser.close();
if (failed === targets.length) {
  process.exitCode = 1;
}
