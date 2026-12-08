// One-off generator for public/apple-touch-icon.png (180x180) from favicon.svg.
// Run: node scripts/generate-apple-touch-icon.mjs
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
import { join } from 'path';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#1e40af"/>
  <text x="16" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="white" font-weight="700">T</text>
</svg>`;

const html = `<!doctype html><html><body style="margin:0">${svg}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluateHandle(() => document.fonts.ready);
const buffer = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 180, height: 180 } });
await browser.close();

const out = join(process.cwd(), 'public', 'apple-touch-icon.png');
writeFileSync(out, buffer);
console.log(`apple-touch-icon.png written: ${out} (${(buffer.length / 1024).toFixed(1)} KB)`);