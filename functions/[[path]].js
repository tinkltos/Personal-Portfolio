/**
 * Cloudflare Pages Function for multilingual routing.
 * Handles: /, /uk, /uk/, /en, /en/, static assets, and 404.
 */
export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Static assets - let Cloudflare serve them directly
  if (isStaticAsset(pathname)) {
    return next();
  }

  // Language routes - rewrite to appropriate HTML file (200 rewrite, URL stays same)
  if (pathname === '/' || pathname === '/uk' || pathname === '/uk/') {
    return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
  }

  if (pathname === '/en' || pathname === '/en/') {
    return env.ASSETS.fetch(new Request(new URL('/en.html', request.url), request));
  }

  // Unknown routes - serve 404.html with genuine 404 status
  const notFoundResponse = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url), request));
  return new Response(notFoundResponse.body, {
    status: 404,
    statusText: 'Not Found',
    headers: notFoundResponse.headers,
  });
}

function isStaticAsset(pathname) {
  // Static asset extensions that Cloudflare should serve directly
  const staticExtensions = [
    '.js', '.css', '.map', '.ico', '.png', '.jpg', '.jpeg', '.gif', '.svg',
    '.webp', '.avif', '.woff', '.woff2', '.ttf', '.eot', '.pdf', '.xml',
    '.txt', '.json', '.webmanifest', '.html'
  ];
  return staticExtensions.some(ext => pathname.endsWith(ext));
}