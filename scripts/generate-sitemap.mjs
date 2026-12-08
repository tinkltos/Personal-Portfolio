import { writeFileSync } from 'fs';
import { join } from 'path';

const BASE_URL = 'https://taras.dev';
const LAST_MODIFIED = new Date().toISOString().split('T')[0];

function generateSitemap() {
  const urls = [
    {
      loc: `${BASE_URL}/uk`,
      lastmod: LAST_MODIFIED,
      changefreq: 'monthly',
      priority: '1.0',
      alternates: [
        { hreflang: 'uk', href: `${BASE_URL}/uk` },
        { hreflang: 'en', href: `${BASE_URL}/en` },
        { hreflang: 'x-default', href: `${BASE_URL}/uk` },
      ],
    },
    {
      loc: `${BASE_URL}/en`,
      lastmod: LAST_MODIFIED,
      changefreq: 'monthly',
      priority: '0.9',
      alternates: [
        { hreflang: 'uk', href: `${BASE_URL}/uk` },
        { hreflang: 'en', href: `${BASE_URL}/en` },
        { hreflang: 'x-default', href: `${BASE_URL}/uk` },
      ],
    },
  ];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

  urls.forEach((urlData) => {
    xml += '  <url>\n';
    xml += `    <loc>${urlData.loc}</loc>\n`;
    xml += `    <lastmod>${urlData.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${urlData.changefreq}</changefreq>\n`;
    xml += `    <priority>${urlData.priority}</priority>\n`;

    urlData.alternates.forEach((alt) => {
      xml += `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />\n`;
    });

    xml += '  </url>\n';
  });

  xml += '</urlset>\n';

  const outputPath = join(process.cwd(), 'public', 'sitemap.xml');
  writeFileSync(outputPath, xml);
  console.log(`Sitemap generated at ${outputPath}`);
  console.log(`Total URLs: ${urls.length}`);
}

generateSitemap();
