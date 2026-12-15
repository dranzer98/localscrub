import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Production CSP keeps PDF/image work origin-bound. The only external allowance
// is jsDelivr for /compress-video: Cloudflare Workers rejects the ~31 MB
// ffmpeg-core.wasm as a static asset (25 MiB cap), so that engine is fetched
// on demand. User files still never upload. Dev is excluded for Vite HMR.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net",
  "worker-src 'self' blob:",
  "connect-src 'self' blob: data: https://cdn.jsdelivr.net",
  "img-src 'self' blob: data:",
  "font-src 'self' blob: data:",
  "style-src 'self' 'unsafe-inline'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

function offlineCsp(): Plugin {
  return {
    name: 'localscrub-offline-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}" />`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), offlineCsp()],
  // pdf.js and pdf-lib ship in the bundle. ffmpeg core WASM is loaded at runtime
  // from jsDelivr (Workers asset size limit), so it is not emitted into dist/.
  build: { chunkSizeWarningLimit: 3500 },
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'],
  },
  server: { host: '127.0.0.1', port: 4517, strictPort: true },
  preview: { host: '127.0.0.1', port: 4518, strictPort: true },
})
