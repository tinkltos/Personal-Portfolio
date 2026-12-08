import { writeFileSync } from 'fs';
import { join } from 'path';

const BASE_URL = 'https://taras.dev';
const LAST_MODIFIED = new Date().toISOString().split('T')[0];

// Since this is a single-page application with sections,
// we generate URLs for both language versions
const routes = ['', '#about', '#projects', '#expertise', '#experience', '#contact'];

function generateSitemap() {
  const urls = [];

  // Ukrainian version (default)
  routes.forEach(route => {
    const url = `${BASE_URL}/uk${route}`;
    urls.push({
      loc: url,
      lastmod: LAST_MODIFIED,
      changefreq: 'monthly',
      priority: route === '' ? '1.0' : '0.8',
      alternates: [
        { hreflang: 'uk', href: `${BASE_URL}/uk${route}` },
        { hreflang: 'en', href: `${BASE_URL}/en${route}` },
        { hreflang: 'x-default', href: `${BASE_URL}/uk${route}` },
      ],
    });
  });

  // English version
  routes.forEach(route => {
    const url = `${BASE_URL}/en${route}`;
    urls.push({
      loc: url,
      lastmod: LAST_MODIFIED,
      changefreq: 'monthly',
      priority: route === '' ? '0.9' : '0.7',
      alternates: [
        { hreflang: 'uk', href: `${BASE_URL}/uk${route}` },
        { hreflang: 'en', href: `${BASE_URL}/en${route}` },
        { hreflang: 'x-default', href: `${BASE_URL}/uk${route}` },
      ],
    });
  });

  // Also add root URL redirecting to Ukrainian (x-default)
  urls.unshift({
    loc: BASE_URL,
    lastmod: LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '1.0',
    alternates: [
      { hreflang: 'uk', href: `${BASE_URL}/uk` },
      { hreflang: 'en', href: `${BASE_URL}/en` },
      { hreflang: 'x-default', href: `${BASE_URL}/uk` },
    ],
  });

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

  urls.forEach(urlData => {
    xml += '  <url>\n';
    xml += `    <loc>${urlData.loc}</loc>\n`;
    xml += `    <lastmod>${urlData.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${urlData.changefreq}</changefreq>\n`;
    xml += `    <priority>${urlData.priority}</priority>\n`;

    urlData.alternates.forEach(alt => {
      xml += `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />\n`;
    });

    xml += '  </url>\n';
  });

  xml += '</urlset>';

  const outputPath = join(process.cwd(), 'public', 'sitemap.xml');
  writeFileSync(outputPath, xml);
  console.log(`Sitemap generated at ${outputPath}`);
  console.log(`Total URLs: ${urls.length}`);
}

generateSitemap();