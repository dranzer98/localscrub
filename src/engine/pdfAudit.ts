import * as pdfjsLib from 'pdfjs-dist'
import type { PDFPageProxy } from 'pdfjs-dist'
import type { SourceFile } from '../types/pdf'

export type AuditSeverity = 'high' | 'medium' | 'info'

export interface AuditFinding {
  id: string
  severity: AuditSeverity
  title: string
  detail: string
  whyScrub: string
}

export interface FileAuditReport {
  fileId: string
  fileName: string
  findings: AuditFinding[]
}

const AUTHOR_KEYS = new Set([
  'Author',
  'Creator',
  'Producer',
  'XMP Author',
  'XMP Creator Tool',
  'XMP Producer',
])

const DATE_KEYS = new Set(['Creation Date', 'Modified Date'])

function bytesIndexOf(haystack: Uint8Array, needle: string, from = 0): number {
  const n = new TextEncoder().encode(needle)
  outer: for (let i = from; i <= haystack.length - n.length; i++) {
    for (let j = 0; j < n.length; j++) {
      if (haystack[i + j] !== n[j]) continue outer
    }
    return i
  }
  return -1
}

function countAsciiMarker(bytes: Uint8Array, marker: string): number {
  let count = 0
  let from = 0
  while (from < bytes.length) {
    const at = bytesIndexOf(bytes, marker, from)
    if (at < 0) break
    count++
    from = at + marker.length
  }
  return count
}

function isDarkColor(color: unknown): boolean {
  if (!Array.isArray(color) || color.length < 3) return false
  const [r, g, b] = color.map(Number)
  if (![r, g, b].every((n) => Number.isFinite(n))) return false
  // PDF annotation colors are often 0..1
  const scale = Math.max(r, g, b) <= 1 ? 255 : 1
  const R = r * scale
  const G = g * scale
  const B = b * scale
  return R < 40 && G < 40 && B < 40
}

function isBlackoutAnnotation(annot: Record<string, unknown>): boolean {
  const subtype = String(annot.subtype ?? annot.SubType ?? '')
  if (/redact/i.test(subtype)) return true
  if (!/square|highlight|ink|stamp|freetext|widget/i.test(subtype) && subtype !== 'Square') {
    // Still allow generic rect-like annotations with black fill
    if (!annot.rect && !annot.Rect) return false
  }
  const color = annot.color ?? annot.Color ?? annot.fillColor ?? annot.fillColor
  const border = annot.borderColor
  const dark = isDarkColor(color) || isDarkColor(border)
  if (!dark && !/redact/i.test(subtype)) return false
  const rect = (annot.rect ?? annot.Rect) as number[] | undefined
  if (!rect || rect.length < 4) return false
  const w = Math.abs(rect[2] - rect[0])
  const h = Math.abs(rect[3] - rect[1])
  // Ignore tiny ticks; blackouts are usually larger.
  return w > 8 && h > 6
}

function textOverlapsBox(
  tx: number,
  ty: number,
  rect: number[],
): boolean {
  const x1 = Math.min(rect[0], rect[2])
  const x2 = Math.max(rect[0], rect[2])
  const y1 = Math.min(rect[1], rect[3])
  const y2 = Math.max(rect[1], rect[3])
  // Small pad so characters near the edge of a drawn box still count.
  return tx >= x1 - 1 && tx <= x2 + 1 && ty >= y1 - 1 && ty <= y2 + 1
}

async function countFakeRedactionHits(page: PDFPageProxy): Promise<number> {
  const [annotations, textContent] = await Promise.all([
    page.getAnnotations({ intent: 'display' }).catch(() => []),
    page.getTextContent().catch(() => ({ items: [] as unknown[] })),
  ])

  const boxes = (annotations as Record<string, unknown>[]).filter(isBlackoutAnnotation)
  if (!boxes.length) return 0

  let hits = 0
  for (const item of textContent.items) {
    if (!item || typeof item !== 'object' || !('str' in item)) continue
    const str = String((item as { str?: string }).str ?? '').trim()
    if (!str) continue
    const transform = (item as { transform?: number[] }).transform
    if (!transform || transform.length < 6) continue
    const tx = transform[4]
    const ty = transform[5]
    for (const annot of boxes) {
      const rect = (annot.rect ?? annot.Rect) as number[]
      if (textOverlapsBox(tx, ty, rect)) {
        hits++
        break
      }
    }
  }
  return hits
}

/**
 * Heuristic: look for filled rectangles drawn with a near-black fill that sit
 * on top of selectable text. Catches many “black box over text” edits that
 * never used a real redaction annotation.
 */
async function countDrawnBlackoutHits(page: PDFPageProxy): Promise<number> {
  const [ops, textContent] = await Promise.all([
    page.getOperatorList().catch(() => null),
    page.getTextContent().catch(() => ({ items: [] as unknown[] })),
  ])
  if (!ops) return 0

  const OPS = pdfjsLib.OPS
  let fillIsBlack = false
  const rects: number[][] = []
  let pendingRect: number[] | null = null

  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i]
    const args = ops.argsArray[i] as unknown[]

    if (fn === OPS.setFillRGBColor || fn === OPS.setFillGray) {
      if (fn === OPS.setFillGray) {
        const g = Number(args[0])
        fillIsBlack = Number.isFinite(g) && g < 0.15
      } else {
        fillIsBlack = isDarkColor(args)
      }
    } else if (fn === OPS.rectangle && args.length >= 4) {
      const [x, y, w, h] = args.map(Number)
      pendingRect = [x, y, x + w, y + h]
    } else if (
      pendingRect &&
      fillIsBlack &&
      (fn === OPS.fill || fn === OPS.fillStroke || fn === OPS.eoFill || fn === OPS.eoFillStroke)
    ) {
      const [x1, y1, x2, y2] = pendingRect
      if (Math.abs(x2 - x1) > 8 && Math.abs(y2 - y1) > 6) rects.push(pendingRect)
      pendingRect = null
    } else if (fn === OPS.constructPath) {
      // Newer pdf.js may pack rectangles into constructPath; skip for simplicity.
      pendingRect = null
    }
  }

  if (!rects.length) return 0

  let hits = 0
  for (const item of textContent.items) {
    if (!item || typeof item !== 'object' || !('str' in item)) continue
    const str = String((item as { str?: string }).str ?? '').trim()
    if (!str) continue
    const transform = (item as { transform?: number[] }).transform
    if (!transform || transform.length < 6) continue
    const tx = transform[4]
    const ty = transform[5]
    if (rects.some((r) => textOverlapsBox(tx, ty, r))) hits++
  }
  return hits
}

export async function auditPdfFile(file: SourceFile): Promise<FileAuditReport> {
  const findings: AuditFinding[] = []
  const { metadata, bytes, proxy, name, id, pageCount } = file

  const authorFields = metadata.fields.filter((f) => AUTHOR_KEYS.has(f.label) || /author|creator|producer/i.test(f.label))
  if (authorFields.length) {
    findings.push({
      id: 'author',
      severity: 'high',
      title: 'Hidden name or software is still in the file',
      detail: authorFields.map((f) => `${f.label}: ${f.value}`).join(' · '),
      whyScrub:
        'Anyone who opens the PDF properties can see who created it and which app wrote it. Scrubbing clears those fields.',
    })
  }

  const dateFields = metadata.fields.filter((f) => DATE_KEYS.has(f.label))
  if (dateFields.length) {
    findings.push({
      id: 'dates',
      severity: 'medium',
      title: 'Creation and edit dates are still attached',
      detail: dateFields.map((f) => `${f.label}: ${f.value}`).join(' · '),
      whyScrub: 'Timestamps can reveal when a document was prepared or last changed.',
    })
  }

  if (metadata.hidden.hasXmpMetadata) {
    findings.push({
      id: 'xmp',
      severity: 'medium',
      title: 'Extra hidden metadata stream found',
      detail: 'This PDF includes an XMP metadata packet beyond the normal title/author fields.',
      whyScrub: 'Scrubbing rebuilds the file so that extra packet is not carried into the download.',
    })
  }

  if (metadata.hidden.hasJavaScript) {
    findings.push({
      id: 'js',
      severity: 'high',
      title: 'This PDF can run embedded scripts',
      detail: 'The file advertises JavaScript actions that some PDF readers may execute.',
      whyScrub: 'A scrubbed export rebuilds pages without those actions.',
    })
  }

  if (metadata.hidden.attachmentCount > 0) {
    findings.push({
      id: 'attachments',
      severity: 'high',
      title: 'Files are embedded inside this PDF',
      detail: `${metadata.hidden.attachmentCount} attached file${metadata.hidden.attachmentCount === 1 ? '' : 's'} found.`,
      whyScrub: 'Attachments can hold copies of data you thought you left out. Scrubbing drops them.',
    })
  }

  if (metadata.hidden.formFieldCount > 0) {
    findings.push({
      id: 'forms',
      severity: 'medium',
      title: 'Fillable form fields are present',
      detail: `${metadata.hidden.formFieldCount} form field${metadata.hidden.formFieldCount === 1 ? '' : 's'} detected.`,
      whyScrub: 'Form values can stick around even when the page looks flat. Flattening burns the visible page into an image.',
    })
  }

  const eofCount = countAsciiMarker(bytes, '%%EOF')
  const hasPrev = bytesIndexOf(bytes, '/Prev') >= 0
  if (eofCount > 1 || hasPrev) {
    findings.push({
      id: 'versions',
      severity: 'high',
      title: 'Earlier versions may still be inside the file',
      detail: hasPrev
        ? 'The PDF trailer points at a previous revision (/Prev).'
        : `Found ${eofCount} end-of-file markers, which often means the file was updated in place.`,
      whyScrub:
        '“Deleted” or covered content from an older save can still be recoverable. A scrubbed download is a fresh file, not an edit on top of the old one.',
    })
  }

  let fakeHits = 0
  let suspectPages = 0
  const pageLimit = Math.min(pageCount, 40)
  for (let i = 1; i <= pageLimit; i++) {
    const page = await proxy.getPage(i)
    const annotHits = await countFakeRedactionHits(page)
    const drawnHits = annotHits > 0 ? 0 : await countDrawnBlackoutHits(page)
    const pageHits = annotHits + drawnHits
    if (pageHits > 0) {
      fakeHits += pageHits
      suspectPages++
    }
  }

  if (fakeHits > 0) {
    findings.push({
      id: 'fake-redaction',
      severity: 'high',
      title: 'Possible fake blackouts over real text',
      detail: `Found selectable text under dark boxes on ${suspectPages} page${suspectPages === 1 ? '' : 's'} (about ${fakeHits} text hit${fakeHits === 1 ? '' : 's'}).${
        pageCount > pageLimit ? ` Checked the first ${pageLimit} pages.` : ''
      }`,
      whyScrub:
        'A black rectangle that only covers text can be removed or copied around. LocalScrub burns the page into an image so the characters underneath are gone.',
    })
  }

  if (findings.length === 0) {
    findings.push({
      id: 'clean',
      severity: 'info',
      title: 'No obvious privacy landmines on a quick pass',
      detail:
        'No author fields, scripts, attachments, prior-version markers, or obvious fake blackouts turned up. You can still scrub before sharing if you want a freshly rebuilt file.',
      whyScrub: 'A scrubbed export is still the safest way to strip anything this quick check cannot see.',
    })
  }

  return { fileId: id, fileName: name, findings }
}

export async function auditPdfFiles(files: SourceFile[]): Promise<FileAuditReport[]> {
  const reports: FileAuditReport[] = []
  for (const file of files) {
    reports.push(await auditPdfFile(file))
  }
  return reports
}

export function auditNeedsAttention(reports: FileAuditReport[]): boolean {
  return reports.some((r) => r.findings.some((f) => f.severity === 'high' || f.severity === 'medium'))
}
