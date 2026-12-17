/**
 * Cloudflare Worker in front of static assets.
 *
 * wrangler.toml uses not_found_handling = "single-page-application" so deep
 * links (/scrub-link, /qr-code, localized /es/..., PDF presets, etc.) return
 * the app shell instead of a bare 404.
 *
 * That SPA fallback must not apply to:
 *   - hashed /assets/* and /pdfjs/* files (stale index.html would break CSS/JS)
 *   - crawl/meta files (robots.txt, sitemap.xml, site.webmanifest)
 * Otherwise crawlers and stale deploys get HTML with status 200.
 */
const META_FILES = ['/robots.txt', '/sitemap.xml', '/site.webmanifest']

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const path = url.pathname

    // Trailing slash on meta files misses the real asset and would SPA to HTML.
    for (const meta of META_FILES) {
      if (path === `${meta}/`) {
        url.pathname = meta
        return Response.redirect(url.toString(), 301)
      }
    }

    const isStaticFile =
      path.startsWith('/assets/') ||
      path.startsWith('/pdfjs/') ||
      META_FILES.includes(path) ||
      /\.(css|js|mjs|map|wasm|png|jpe?g|gif|svg|webp|ico|woff2?|txt|xml|webmanifest)$/i.test(
        path,
      )

    const response = await env.ASSETS.fetch(request)

    if (isStaticFile) {
      const type = response.headers.get('content-type') || ''
      // SPA mode serves index.html for unknown paths; reject that for assets.
      if (response.ok && type.includes('text/html')) {
        return new Response('Not found', {
          status: 404,
          headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'no-store',
          },
        })
      }
    }

    return response
  },
}
