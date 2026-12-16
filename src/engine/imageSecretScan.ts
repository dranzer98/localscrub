/**
 * Local OCR + regex secret detection for screenshots.
 * Tesseract worker/lang assets are served from /tesseract (same origin).
 */

import type { NormRect } from './photoResize'

export interface DetectedSecretBox extends NormRect {
  id: string
  label: string
  text: string
}

function luhnOk(digits: string): boolean {
  if (digits.length < 13 || digits.length > 19) return false
  let sum = 0
  let alt = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48
    if (alt) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}

const SECRET_CHECKS: { label: string; re: RegExp; validate?: (s: string) => boolean }[] = [
  {
    label: 'API key',
    re: /(?:sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9\-._~+/]+=*)/i,
  },
  { label: 'Email', re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
  {
    label: 'SSN',
    re: /(?!000|666|9\d{2})\d{3}[-\s]?(?!00)\d{2}[-\s]?(?!0000)\d{4}/,
  },
  {
    label: 'Card',
    re: /(?:\d[ -]*?){13,19}/,
    validate: (s) => luhnOk(s.replace(/\D/g, '')),
  },
  {
    label: 'Phone',
    re: /(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}/,
    validate: (s) => {
      const d = s.replace(/\D/g, '')
      return d.length === 10 || d.length === 11
    },
  },
  {
    label: 'IP',
    re: /(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)/,
  },
]

function classify(text: string): string | null {
  const trimmed = text.trim()
  if (trimmed.length < 4) return null
  for (const check of SECRET_CHECKS) {
    const m = trimmed.match(check.re)
    if (!m) continue
    if (check.validate && !check.validate(m[0])) continue
    return check.label
  }
  return null
}

function padBox(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  imgW: number,
  imgH: number,
  pad = 4,
): NormRect {
  const left = Math.max(0, x0 - pad)
  const top = Math.max(0, y0 - pad)
  const right = Math.min(imgW, x1 + pad)
  const bottom = Math.min(imgH, y1 + pad)
  return {
    x: left / imgW,
    y: top / imgH,
    width: Math.max(1, right - left) / imgW,
    height: Math.max(1, bottom - top) / imgH,
  }
}

let workerPromise: Promise<import('tesseract.js').Worker> | null = null

async function getWorker() {
  if (!workerPromise) {
    workerPromise = (async () => {
      const { createWorker } = await import('tesseract.js')
      return createWorker('eng', 1, {
        workerPath: '/tesseract/worker.min.js',
        corePath: '/tesseract',
        langPath: '/tesseract',
        workerBlobURL: false,
        gzip: true,
      })
    })()
  }
  return workerPromise
}

export async function scanImageForSecrets(
  source: HTMLImageElement | HTMLCanvasElement,
  onProgress?: (ratio: number, label: string) => void,
): Promise<DetectedSecretBox[]> {
  const canvas = document.createElement('canvas')
  const w = 'naturalWidth' in source ? source.naturalWidth || source.width : source.width
  const h = 'naturalHeight' in source ? source.naturalHeight || source.height : source.height
  if (!w || !h) return []

  // Cap OCR canvas for speed while keeping enough detail for secrets.
  const maxSide = 1600
  const scale = Math.min(1, maxSide / Math.max(w, h))
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) return []
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)

  onProgress?.(0.05, 'Loading local OCR engine…')
  const worker = await getWorker()
  onProgress?.(0.2, 'Scanning screenshot for secrets…')

  const result = await worker.recognize(canvas)
  onProgress?.(0.9, 'Matching PII patterns…')

  // tesseract.js Page typings omit word/line arrays in some versions.
  const page = result.data as {
    words?: { text?: string; bbox?: { x0: number; y0: number; x1: number; y1: number } }[]
    lines?: { text?: string; bbox?: { x0: number; y0: number; x1: number; y1: number } }[]
  }
  const words = page.words ?? []
  const boxes: DetectedSecretBox[] = []
  let n = 0

  for (const word of words) {
    const text = word.text?.trim() ?? ''
    const label = classify(text)
    if (!label) continue
    const bbox = word.bbox
    if (!bbox) continue
    // Word coords are in OCR canvas space; normalize to source image.
    const box = padBox(
      bbox.x0 / scale,
      bbox.y0 / scale,
      bbox.x1 / scale,
      bbox.y1 / scale,
      w,
      h,
    )
    n += 1
    boxes.push({
      id: `ocr-${n}-${label}`,
      label,
      text,
      ...box,
    })
  }

  // Also scan line-level text for multi-token secrets (emails split oddly).
  for (const line of page.lines ?? []) {
    const text = line.text?.trim() ?? ''
    const label = classify(text)
    if (!label) continue
    const bbox = line.bbox
    if (!bbox) continue
    const already = boxes.some(
      (b) =>
        Math.abs(b.x - bbox.x0 / scale / w) < 0.02 &&
        Math.abs(b.y - bbox.y0 / scale / h) < 0.02,
    )
    if (already) continue
    n += 1
    boxes.push({
      id: `ocr-line-${n}-${label}`,
      label,
      text,
      ...padBox(bbox.x0 / scale, bbox.y0 / scale, bbox.x1 / scale, bbox.y1 / scale, w, h, 6),
    })
  }

  onProgress?.(1, 'Done')
  canvas.width = 0
  canvas.height = 0
  return boxes
}

export async function terminateSecretScanner(): Promise<void> {
  if (!workerPromise) return
  try {
    const worker = await workerPromise
    await worker.terminate()
  } catch {
    /* ignore */
  }
  workerPromise = null
}
