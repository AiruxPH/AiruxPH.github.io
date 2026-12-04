import { mkdir } from 'node:fs/promises';
import path from 'node:path';

/**
 * Navigates to `url` at 1280x800 and saves a PNG screenshot to `outputPath`.
 */
export async function captureScreenshot(page, url, outputPath) {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: outputPath, fullPage: false });
}
