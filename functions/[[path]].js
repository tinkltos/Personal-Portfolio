/**
 * Cloudflare Pages Function for multilingual routing and production hardening.
 *
 * Fixes applied (production audit):
 * 1. HTTP -> HTTPS: permanent 301 redirect preserving path + query.
 * 2. Trailing-slash canonical routing: /uk/ -> /uk (301), /en/ -> /en (301).
 *    Root '/' keeps Ukrainian default locale (no redirect).
 * 3. Unknown routes: genuine HTTP 404 (not soft-404 200).
 * 4. Static assets served directly via next() (no false 404 classification).
 *
 * Redirect-loop safety:
 * - HTTP redirect fires once (http -> https), then HTTPS routing handles the request.
 * - Trailing-slash redirect fires once (/uk/ -> /uk, /en/ -> /en); canonical /uk and /en
 *   serve content directly with 200, so no loop.
 * - Query parameters are preserved on every redirect.
 */
export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const search = url.search;

  // 1. HTTP -> HTTPS permanent redirect (preserve path + query)
  if (url.protocol === 'http:') {
    const httpsUrl = new URL(request.url);
    httpsUrl.protocol = 'https:';
    return new Response(null, {
      status: 301,
      statusText: 'Moved Permanently',
      headers: { Location: httpsUrl.href },
    });
  }

  // 2. Static assets - let Cloudflare serve them directly (avoid false 404)
  if (isStaticAsset(pathname)) {
    return next();
  }

  // 3. Trailing-slash canonical redirects for localized routes only.
  //    '/' (root) is NOT redirected: it serves the Ukrainian default (index.html).
  if (pathname.endsWith('/')) {
    const canonicalPath = pathname.slice(0, -1); // strip trailing slash
    if (canonicalPath === '/uk' || canonicalPath === '/en') {
      const target = new URL(request.url);
      target.pathname = canonicalPath;
      // search is already preserved by new URL(request.url) cloning.
      return new Response(null, {
        status: 301,
        statusText: 'Moved Permanently',
        headers: { Location: target.href },
      });
    }
    // '/' trailing-slash case falls through to language routing below.
  }

  // 4. Language routes - rewrite to HTML file (200, URL stays canonical)
  if (pathname === '/' || pathname === '/uk') {
    return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
  }

  if (pathname === '/en') {
    return env.ASSETS.fetch(new Request(new URL('/en.html', request.url), request));
  }

  // 5. Unknown routes - genuine 404 status (not soft-404)
  const notFoundResponse = await env.ASSETS.fetch(
    new Request(new URL('/404.html', request.url), request)
  );
  return new Response(notFoundResponse.body, {
    status: 404,
    statusText: 'Not Found',
    headers: notFoundResponse.headers,
  });
}

function isStaticAsset(pathname) {
  // Static asset extensions Cloudflare serves directly.
  const staticExtensions = [
    '.js', '.css', '.map', '.ico', '.png', '.jpg', '.jpeg', '.gif', '.svg',
    '.webp', '.avif', '.woff', '.woff2', '.ttf', '.eot', '.pdf', '.xml',
    '.txt', '.json', '.webmanifest', '.html'
  ];
  return staticExtensions.some(ext => pathname.endsWith(ext));
}