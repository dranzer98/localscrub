/**
 * Cloudflare Worker in front of static assets.
 *
 * SPA fallback must not apply to hashed /assets/* files. Otherwise a stale
 * index.html that points at an old CSS/JS hash gets index.html back with
 * status 200 (and sometimes long-cache headers), which drops all styling
 * and can look like a crash.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const path = url.pathname
    const isHashedOrStaticAsset =
      path.startsWith('/assets/') ||
      path.startsWith('/pdfjs/') ||
      /\.(css|js|mjs|map|wasm|png|jpe?g|gif|svg|webp|ico|woff2?)$/i.test(path)

    const response = await env.ASSETS.fetch(request)

    if (isHashedOrStaticAsset) {
      const type = response.headers.get('content-type') || ''
      // SPA mode serves index.html for unknown paths — reject that for assets.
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
