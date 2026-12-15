import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Production-only CSP: the browser itself refuses any network request that
// leaves this origin. Dev is excluded because Vite's HMR needs inline scripts
// and a websocket.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "worker-src 'self' blob:",
  "connect-src 'self' blob: data:",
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
  // pdf.js, pdf-lib, and ffmpeg.wasm are large by nature and must ship locally to work offline.
  build: { chunkSizeWarningLimit: 3500 },
  assetsInclude: ['**/*.wasm'],
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util', '@ffmpeg/core'],
  },
  server: { host: '127.0.0.1', port: 4517, strictPort: true },
  preview: { host: '127.0.0.1', port: 4518, strictPort: true },
})
