/**
 * Static Site Generation script for Vite + React portfolio.
 * Renders the React app to HTML for each locale at build time.
 */
import { readFileSync, writeFileSync, existsSync, cpSync } from 'fs';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { build as viteBuild } from 'vite';
import { spawnSync } from 'child_process';

const __dirname = resolve(fileURLToPath(import.meta.url), '..');
const ROOT = resolve(__dirname, '..');
const DIST = resolve(ROOT, 'dist');

const LOCALES = [
  { code: 'uk', url: '/uk', htmlFile: 'index.html', canonical: 'https://taras.dev/uk' },
  { code: 'en', url: '/en', htmlFile: 'en.html', canonical: 'https://taras.dev/en' },
];

async function runSSG() {
  console.log('🔨 Starting SSG build...');

  // 1. Build the SSR entry bundle FIRST (to a separate location to not overwrite HTML templates)
  console.log('📦 Building SSR bundle...');
  const ssrBuildResult = spawnSync('npx', ['vite', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', 'dist-ssr', '--ssrManifest'], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: true,
  });

  if (ssrBuildResult.status !== 0) {
    throw new Error('SSR build failed');
  }
  console.log('✅ SSR bundle built');

  // 2. Build the client bundle
  console.log('📦 Building client bundle...');
  await viteBuild({
    configFile: resolve(ROOT, 'vite.config.ts'),
    root: ROOT,
    mode: 'production',
    build: {
      ssr: false,
      outDir: 'dist',
    },
  });
  console.log('✅ Client bundle built');

  // 3. Copy SSR entry to dist for import
  const ssrEntrySrc = resolve(ROOT, 'dist-ssr', 'entry-server.js');
  const ssrEntryDest = resolve(DIST, 'entry-server.js');
  if (!existsSync(ssrEntrySrc)) {
    throw new Error(`SSR entry not found at ${ssrEntrySrc}`);
  }
  cpSync(ssrEntrySrc, ssrEntryDest);

  // 4. Load the SSR entry module
  console.log('🔄 Loading SSR entry...');
  if (!existsSync(ssrEntryDest)) {
    throw new Error(`SSR entry not found at ${ssrEntryDest}.`);
  }

  const { renderApp } = await import(`file://${ssrEntryDest}`);

  // 5. Read the template HTML files (from dist, which now has the client build output)
  const templates = {};
  for (const locale of LOCALES) {
    const templatePath = resolve(DIST, locale.htmlFile);
    if (!existsSync(templatePath)) {
      throw new Error(`Template not found: ${templatePath}`);
    }
    templates[locale.code] = readFileSync(templatePath, 'utf-8');
  }

  // 6. Render each locale and inject into template
  for (const locale of LOCALES) {
    console.log(`🖌️  Rendering ${locale.code} (${locale.url})...`);

    const appHtml = renderApp(locale.code);

    // Inject the rendered app HTML into the template
    let html = templates[locale.code];

    // Replace the empty root div with the rendered content
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    // Ensure the html lang attribute is correct
    html = html.replace(/<html lang="[^"]*">/, `<html lang="${locale.code}">`);

    // Write the final HTML
    const outputPath = resolve(DIST, locale.htmlFile);
    writeFileSync(outputPath, html);
    console.log(`✅ Written ${outputPath}`);
  }

  // Cleanup temporary SSR build directory
  try {
    const { rmSync } = await import('fs');
    rmSync(resolve(ROOT, 'dist-ssr'), { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }

  console.log('🎉 SSG complete!');
}

runSSG().catch((err) => {
  console.error('❌ SSG failed:', err);
  process.exit(1);
});