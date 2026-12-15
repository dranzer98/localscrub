import { Util } from 'pdfjs-dist'
import type { TextItem } from 'pdfjs-dist/types/src/display/api'
import type { PageItem, RedactionBox, SourceFile } from '../types/pdf'
import { createId, effectiveRotation } from './pdfLoader'

export type PiiKind = 'ssn' | 'credit-card' | 'email' | 'phone'

export interface PiiMatch {
  id: string
  kind: PiiKind
  label: string
  text: string
  box: RedactionBox
}

const KIND_LABEL: Record<PiiKind, string> = {
  ssn: 'SSN',
  'credit-card': 'Card',
  email: 'Email',
  phone: 'Phone',
}

/** Patterns run against each text item. Credit cards are Luhn-checked afterwards. */
const PATTERNS: { kind: PiiKind; re: RegExp }[] = [
  {
    kind: 'ssn',
    re: /\b(?!000|666|9\d{2})\d{3}[-\s]?(?!00)\d{2}[-\s]?(?!0000)\d{4}\b/g,
  },
  {
    kind: 'credit-card',
    re: /\b(?:\d[ -]*?){13,19}\b/g,
  },
  {
    kind: 'email',
    re: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
  },
  {
    kind: 'phone',
    re: /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g,
  },
]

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

function isLikelyMatch(kind: PiiKind, raw: string): boolean {
  if (kind === 'credit-card') {
    const digits = raw.replace(/\D/g, '')
    return luhnOk(digits)
  }
  if (kind === 'phone') {
    const digits = raw.replace(/\D/g, '')
    // Avoid matching random 10-digit runs that are really SSNs without dashes
    // when those already matched the SSN pattern; still allow formatted phones.
    return digits.length === 10 || digits.length === 11
  }
  return true
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n))
}

function itemGeometry(
  item: TextItem,
  viewportTransform: number[],
  viewportWidth: number,
  viewportHeight: number,
): { x: number; y: number; width: number; height: number } | null {
  if (!item.str) return null

  // item.width is already in PDF user-space units (same as transform[4/5]).
  // Util.applyTransform mutates the point in place.
  const start: [number, number] = [item.transform[4], item.transform[5]]
  const end: [number, number] = [item.transform[4] + item.width, item.transform[5]]
  Util.applyTransform(start, viewportTransform)
  Util.applyTransform(end, viewportTransform)

  const tx = Util.transform(viewportTransform, item.transform)
  const fontHeight = Math.hypot(tx[2], tx[3])
  const width = Math.hypot(end[0] - start[0], end[1] - start[1])
  if (!(fontHeight > 0) || !(width > 0)) return null

  const left = Math.min(start[0], end[0])
  // Viewport Y grows downward; glyphs sit above the baseline.
  const top = Math.min(start[1], end[1]) - fontHeight
  return {
    x: clamp01(left / viewportWidth),
    y: clamp01(top / viewportHeight),
    width: clamp01(width / viewportWidth),
    height: clamp01(fontHeight / viewportHeight),
  }
}

function padBox(box: RedactionBox, padLeft: number, padRight: number, padY: number): RedactionBox {
  const x = clamp01(box.x - padLeft)
  const y = clamp01(box.y - padY)
  const right = clamp01(box.x + box.width + padRight)
  const bottom = clamp01(box.y + box.height + padY)
  return { id: box.id, x, y, width: Math.max(0, right - x), height: Math.max(0, bottom - y) }
}

/** Proportional-font-aware slice ratios inside a text item (avoids mono-width index math). */
function measureSliceRatios(full: string, start: number, end: number, fontPx: number): {
  startRatio: number
  endRatio: number
} {
  if (!full.length) return { startRatio: 0, endRatio: 1 }
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return { startRatio: start / full.length, endRatio: end / full.length }
  }
  ctx.font = `${Math.max(8, fontPx)}px Helvetica, Arial, sans-serif`
  const total = ctx.measureText(full).width || 1
  const before = ctx.measureText(full.slice(0, start)).width
  const through = ctx.measureText(full.slice(0, end)).width
  canvas.width = 0
  canvas.height = 0
  return { startRatio: before / total, endRatio: through / total }
}

/**
 * Scans the selectable text layer of one page for common PII patterns and
 * returns normalized highlight boxes relative to the displayed page.
 */
export async function scanPageForPii(file: SourceFile, pageItem: PageItem): Promise<PiiMatch[]> {
  const page = await file.proxy.getPage(pageItem.sourceIndex + 1)
  const rotation = effectiveRotation(page, pageItem.rotation)
  const viewport = page.getViewport({ scale: 1, rotation })
  const content = await page.getTextContent({ includeMarkedContent: false })
  const matches: PiiMatch[] = []
  const seen = new Set<string>()

  for (const raw of content.items) {
    if (!('str' in raw) || !raw.str) continue
    const item = raw as TextItem
    const geom = itemGeometry(item, viewport.transform as number[], viewport.width, viewport.height)
    if (!geom) continue

    for (const { kind, re } of PATTERNS) {
      re.lastIndex = 0
      let m: RegExpExecArray | null
      while ((m = re.exec(item.str)) !== null) {
        const text = m[0]
        if (!isLikelyMatch(kind, text)) continue

        const start = m.index
        const end = start + text.length
        const fontPx = geom.height * viewport.height
        const { startRatio, endRatio } = measureSliceRatios(item.str, start, end, fontPx)
        const box: RedactionBox = {
          id: createId('pii'),
          x: geom.x + geom.width * startRatio,
          y: geom.y,
          width: geom.width * Math.max(endRatio - startRatio, 0.02),
          height: geom.height,
        }

        const key = `${kind}:${pageItem.id}:${box.x.toFixed(3)}:${box.y.toFixed(3)}:${text}`
        if (seen.has(key)) continue
        seen.add(key)

        matches.push({
          id: box.id,
          kind,
          label: KIND_LABEL[kind],
          text,
          // Bias left padding: proportional measure can still undershoot slightly.
          box: padBox(box, 0.01, 0.006, 0.004),
        })
      }
    }
  }

  return matches
}

/** Scans every page in the packet; yields progress for UI feedback. */
export async function scanPagesForPii(
  pages: PageItem[],
  files: SourceFile[],
  onProgress?: (done: number, total: number) => void,
): Promise<Map<string, PiiMatch[]>> {
  const byId = new Map(files.map((f) => [f.id, f]))
  const out = new Map<string, PiiMatch[]>()
  let done = 0
  for (const page of pages) {
    const file = byId.get(page.fileId)
    if (file) {
      const hits = await scanPageForPii(file, page)
      if (hits.length) out.set(page.id, hits)
    }
    done++
    onProgress?.(done, pages.length)
  }
  return out
}

export function countPii(map: Map<string, PiiMatch[]>): number {
  let n = 0
  for (const hits of map.values()) n += hits.length
  return n
}

export function summarizePii(map: Map<string, PiiMatch[]>): string {
  const counts: Partial<Record<PiiKind, number>> = {}
  for (const hits of map.values()) {
    for (const hit of hits) counts[hit.kind] = (counts[hit.kind] ?? 0) + 1
  }
  const parts = (Object.keys(KIND_LABEL) as PiiKind[])
    .filter((k) => counts[k])
    .map((k) => `${counts[k]} ${KIND_LABEL[k]}${(counts[k] ?? 0) === 1 ? '' : 's'}`)
  return parts.join(' · ') || 'none'
}
