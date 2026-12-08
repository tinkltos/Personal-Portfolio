// Rasterizes the OG image source SVG into a real 1200x630 JPEG.
// The previous public/assets/og-image.jpg was actually an SVG payload with a
// .jpg extension — social crawlers (Telegram, X, Facebook) reject SVG for
// og:image, so link previews were broken. This script produces a genuine
// raster JPEG from scripts/og-image-source.svg.
// Run: node scripts/generate-og-image.mjs
import { chromium } from 'playwright';
import { writeFileSync, readFileSync } from 'fs';
import { join } from 'path';

const svg = readFileSync(join(process.cwd(), 'scripts', 'og-image-source.svg'), 'utf-8');
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(`<!doctype html><html><body style="margin:0">${svg}</body></html>`);
await page.evaluate(() => document.fonts.ready);
const buffer = await page.screenshot({
  type: 'jpeg',
  quality: 88,
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await page.close();
await browser.close();

const out = join(process.cwd(), 'public', 'assets', 'og-image.jpg');
writeFileSync(out, buffer);
console.log(`og-image.jpg: 1200x630 JPEG (${(buffer.length / 1024).toFixed(1)} KB)`);