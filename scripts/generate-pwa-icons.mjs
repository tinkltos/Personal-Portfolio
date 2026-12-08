// Generates the PNG icons referenced by public/site.webmanifest from favicon.svg
// (single source of truth: blue rounded square + white "T").
// Run: node scripts/generate-pwa-icons.mjs
// Outputs: public/icon-192.png, public/icon-512.png, public/icon-512-maskable.png
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
import { join } from 'path';

// The favicon artwork, kept byte-identical in geometry to public/favicon.svg.
const iconMarkup = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#1e40af"/>
  <text x="16" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="white" font-weight="700">T</text>
</svg>`;

// Maskable variant: full-bleed brand background with the artwork scaled to 72%
// and centered, keeping it inside the ~80% circular safe zone required by
// Android/Chrome maskable icon spec (content must survive circular cropping).
const maskableMarkup = (size) => {
  const art = Math.round(size * 0.72);
  const offset = Math.round((size - art) / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="${size}" height="${size}" fill="#1e40af"/>
    <g transform="translate(${offset}, ${offset}) scale(${art / 32})">
      <rect width="32" height="32" rx="6" fill="#1e40af"/>
      <text x="16" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="white" font-weight="700">T</text>
    </g>
  </svg>`;
};

const browser = await chromium.launch();

async function render(markup, size, outFile) {
  const html = `<!doctype html><html><body style="margin:0">${markup}</body></html>`;
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluateHandle(() => document.fonts.ready);
  const buffer = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: size, height: size } });
  await page.close();
  const out = join(process.cwd(), 'public', outFile);
  writeFileSync(out, buffer);
  console.log(`${outFile}: ${size}x${size} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

await render(iconMarkup(192), 192, 'icon-192.png');
await render(iconMarkup(512), 512, 'icon-512.png');
await render(maskableMarkup(512), 512, 'icon-512-maskable.png');

await browser.close();