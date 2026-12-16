/**
 * Copy tesseract.js worker + core into public/tesseract for CSP default-src 'self'.
 * Downloads eng.traineddata.gz once if missing (same-origin OCR, no CDN at runtime).
 */
import { copyFile, mkdir, access, constants as fsConstants } from 'node:fs/promises'
import { createWriteStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Readable } from 'node:stream'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dest = path.join(root, 'public', 'tesseract')
const workerSrc = path.join(root, 'node_modules', 'tesseract.js', 'dist', 'worker.min.js')
const coreDir = path.join(root, 'node_modules', 'tesseract.js-core')

// OEM 1 (LSTM-only) — skip legacy cores to keep the static asset footprint smaller.
const CORE_FILES = [
  'tesseract-core-lstm.wasm.js',
  'tesseract-core-simd-lstm.wasm.js',
  'tesseract-core-relaxedsimd-lstm.wasm.js',
]

const LANG_URL =
  'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz'

async function exists(p) {
  try {
    await access(p, fsConstants.F_OK)
    return true
  } catch {
    return false
  }
}

await mkdir(dest, { recursive: true })
await copyFile(workerSrc, path.join(dest, 'worker.min.js'))
for (const name of CORE_FILES) {
  await copyFile(path.join(coreDir, name), path.join(dest, name))
}

const langPath = path.join(dest, 'eng.traineddata.gz')
if (!(await exists(langPath))) {
  const res = await fetch(LANG_URL)
  if (!res.ok || !res.body) {
    throw new Error(`Failed to download OCR language data: ${res.status}`)
  }
  await pipeline(Readable.fromWeb(res.body), createWriteStream(langPath))
  console.log('Downloaded eng.traineddata.gz to public/tesseract/')
}

console.log(`tesseract assets ready in ${dest}`)
