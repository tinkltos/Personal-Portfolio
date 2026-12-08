import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const distDir = join(process.cwd(), 'dist');
const indexHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');
const enHtml = readFileSync(join(distDir, 'en.html'), 'utf-8');

// Extract the script and link tags from index.html
const scriptMatch = indexHtml.match(/<script type="module"[^>]*><\/script>/);
const linkMatch = indexHtml.match(/<link rel="stylesheet" crossorigin[^>]*>/);

// Replace the development script reference in en.html with production assets
let fixedEnHtml = enHtml;

if (scriptMatch) {
  fixedEnHtml = fixedEnHtml.replace(
    /<script type="module" src="\/src\/main\.tsx"><\/script>/,
    scriptMatch[0]
  );
}

// Remove duplicate font links if any
fixedEnHtml = fixedEnHtml.replace(
  /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Inter:wght@400;500;600;700&family=JetBrains\+Mono:wght@400;500&display=swap" media="print" onload="this\.media='all'" \/>\s*<!-- Critical CSS would be inlined here for production -->/,
  '<!-- Critical CSS would be inlined here for production -->'
);

if (linkMatch) {
  fixedEnHtml = fixedEnHtml.replace(
    /<!-- Critical CSS would be inlined here for production -->/,
    `${linkMatch[0]}\n    <!-- Critical CSS would be inlined here for production -->`
  );
}

writeFileSync(join(distDir, 'en.html'), fixedEnHtml);
console.log('Fixed en.html with production asset references');