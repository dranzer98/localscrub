// Copies pdf.js runtime data (standard fonts, CMaps, ICC profiles and WASM
// image decoders) into public/ so they are served from our own origin and the
// app never needs a CDN.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pdfjsRoot = dirname(require.resolve('pdfjs-dist/package.json'))
const target = join(root, 'public', 'pdfjs')

rmSync(target, { recursive: true, force: true })
mkdirSync(target, { recursive: true })

for (const dir of ['standard_fonts', 'cmaps', 'iccs', 'wasm']) {
  const src = join(pdfjsRoot, dir)
  if (existsSync(src)) cpSync(src, join(target, dir), { recursive: true })
}

console.log(`pdf.js assets copied to ${target}`)
