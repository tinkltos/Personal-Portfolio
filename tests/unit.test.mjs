// Unit tests run with `node --test` (no browser needed).
// Node 24 strips TypeScript types natively, so the plain locale dictionaries
// can be imported directly. Only import modules without runtime dependencies.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { uk } from '../src/i18n/locales/uk.ts';
import { en } from '../src/i18n/locales/en.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = join(root, 'public');

function collectKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return collectKeys(value, path);
    }
    return [path];
  });
}

test('uk and en locales have identical key structures', () => {
  const ukKeys = new Set(collectKeys(uk));
  const enKeys = new Set(collectKeys(en));

  const missingInEn = [...ukKeys].filter((k) => !enKeys.has(k));
  const missingInUk = [...enKeys].filter((k) => !ukKeys.has(k));

  assert.deepEqual(missingInEn, [], `keys present in uk but missing in en: ${missingInEn.join(', ')}`);
  assert.deepEqual(missingInUk, [], `keys present in en but missing in uk: ${missingInUk.join(', ')}`);
});

test('no empty translation strings in uk or en', () => {
  const empties = [];
  for (const [name, dict] of [['uk', uk], ['en', en]]) {
    for (const key of collectKeys(dict)) {
      const value = key.split('.').reduce((acc, part) => acc?.[part], dict);
      if (typeof value === 'string' && value.trim() === '') {
        empties.push(`${name}:${key}`);
      }
    }
  }
  assert.deepEqual(empties, [], `empty translation strings: ${empties.join(', ')}`);
});

test('sitemap.xml exists and contains /uk and /en URLs', () => {
  const sitemapPath = join(publicDir, 'sitemap.xml');
  assert.ok(existsSync(sitemapPath), 'public/sitemap.xml is missing — run npm run generate:sitemap');
  const xml = readFileSync(sitemapPath, 'utf-8');
  assert.match(xml, /<loc>https:\/\/taras\.dev\/uk<\/loc>/);
  assert.match(xml, /<loc>https:\/\/taras\.dev\/en<\/loc>/);
});

test('CV PDFs exist and carry the PDF magic header', () => {
  for (const file of ['cv.pdf', 'cv-en.pdf']) {
    const path = join(publicDir, file);
    assert.ok(existsSync(path), `public/${file} is missing — run npm run generate:cv`);
    const stat = statSync(path);
    assert.ok(stat.size > 20 * 1024, `public/${file} is suspiciously small (${stat.size} bytes)`);
    const head = readFileSync(path).subarray(0, 5).toString('latin1');
    assert.equal(head, '%PDF-', `public/${file} does not start with the PDF magic header`);
  }
});

test('apple-touch-icon.png exists with a valid 180x180 PNG header', () => {
  const path = join(publicDir, 'apple-touch-icon.png');
  assert.ok(existsSync(path), 'public/apple-touch-icon.png is missing');
  const buf = readFileSync(path);
  // PNG signature
  assert.deepEqual([...buf.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  // IHDR width/height (big-endian uint32 at byte offset 16/20)
  assert.equal(buf.readUInt32BE(16), 180, 'apple-touch-icon width must be 180');
  assert.equal(buf.readUInt32BE(20), 180, 'apple-touch-icon height must be 180');
});

test('HTML entry points reference the apple-touch-icon', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = readFileSync(join(root, file), 'utf-8');
    assert.ok(
      html.includes('rel="apple-touch-icon"') && html.includes('/apple-touch-icon.png'),
      `${file} is missing the apple-touch-icon link`
    );
  }
});

test('all icons referenced by site.webmanifest exist with matching PNG dimensions', () => {
  const manifest = JSON.parse(readFileSync(join(publicDir, 'site.webmanifest'), 'utf-8'));
  const pngIcons = manifest.icons.filter((icon) => icon.type === 'image/png');
  assert.ok(pngIcons.length >= 3, 'manifest should reference 192, 512 and 512-maskable PNG icons');
  for (const icon of pngIcons) {
    const path = join(publicDir, icon.src);
    assert.ok(existsSync(path), `manifest icon missing on disk: ${icon.src}`);
    const buf = readFileSync(path);
    assert.deepEqual([...buf.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${icon.src} is not a valid PNG`);
    const [w, h] = icon.sizes.split('x').map(Number);
    assert.equal(buf.readUInt32BE(16), w, `${icon.src} width must be ${w}`);
    assert.equal(buf.readUInt32BE(20), h, `${icon.src} height must be ${h}`);
  }
});