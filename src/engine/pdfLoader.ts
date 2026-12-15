import * as pdfjsLib from 'pdfjs-dist'
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import type {
  MetadataField,
  PageItem,
  PdfMetadata,
  Rotation,
  SourceFile,
} from '../types/pdf'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const ASSET_BASE = `${import.meta.env.BASE_URL}pdfjs/`

const INFO_FIELDS: { key: string; label: string; isDate?: boolean }[] = [
  { key: 'Title', label: 'Title' },
  { key: 'Author', label: 'Author' },
  { key: 'Subject', label: 'Subject' },
  { key: 'Keywords', label: 'Keywords' },
  { key: 'Creator', label: 'Creator' },
  { key: 'Producer', label: 'Producer' },
  { key: 'CreationDate', label: 'Creation Date', isDate: true },
  { key: 'ModDate', label: 'Modified Date', isDate: true },
]

const XMP_FIELDS: { key: string; label: string }[] = [
  { key: 'dc:creator', label: 'XMP Author' },
  { key: 'dc:title', label: 'XMP Title' },
  { key: 'xmp:creatortool', label: 'XMP Creator Tool' },
  { key: 'pdf:producer', label: 'XMP Producer' },
  { key: 'xmpmm:documentid', label: 'XMP Document ID' },
]

export class PdfLoadError extends Error {}

export function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`
}

export function isPdfFile(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export async function loadPdf(
  file: File,
): Promise<{ source: SourceFile; pages: PageItem[] }> {
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)

  const loadingTask = pdfjsLib.getDocument({
    // pdf.js transfers (detaches) the buffer it receives, so hand it a copy
    // and keep the pristine bytes for pdf-lib.
    data: bytes.slice(),
    standardFontDataUrl: `${ASSET_BASE}standard_fonts/`,
    cMapUrl: `${ASSET_BASE}cmaps/`,
    iccUrl: `${ASSET_BASE}iccs/`,
    wasmUrl: `${ASSET_BASE}wasm/`,
    enableXfa: false,
  })

  let proxy: PDFDocumentProxy
  try {
    proxy = await loadingTask.promise
  } catch (error) {
    await loadingTask.destroy().catch(() => undefined)
    if (error instanceof pdfjsLib.PasswordException) {
      throw new PdfLoadError(`"${file.name}" is password-protected. Remove the password first, then try again.`)
    }
    throw new PdfLoadError(`"${file.name}" could not be read as a PDF.`)
  }

  const fileId = createId('file')
  const [metadata, pages] = await Promise.all([
    extractMetadata(proxy),
    readPageSizes(proxy, fileId),
  ])

  return {
    source: {
      id: fileId,
      name: file.name,
      size: file.size,
      bytes,
      proxy,
      pageCount: proxy.numPages,
      metadata,
    },
    pages,
  }
}

async function readPageSizes(proxy: PDFDocumentProxy, fileId: string): Promise<PageItem[]> {
  const pages: PageItem[] = []
  for (let i = 1; i <= proxy.numPages; i++) {
    const page = await proxy.getPage(i)
    const viewport = page.getViewport({ scale: 1 })
    pages.push({
      id: createId('page'),
      fileId,
      sourceIndex: i - 1,
      rotation: 0,
      baseWidth: viewport.width,
      baseHeight: viewport.height,
      redactions: [],
    })
  }
  return pages
}

function stringifyValue(value: unknown): string {
  if (value == null) return ''
  if (Array.isArray(value)) return value.map(stringifyValue).filter(Boolean).join(', ')
  if (typeof value === 'object') {
    const named = (value as { name?: unknown }).name
    return typeof named === 'string' ? named : ''
  }
  return String(value).trim()
}

function formatPdfDate(raw: string): string {
  const date = pdfjsLib.PDFDateString.toDateObject(raw)
  return date ? date.toLocaleString() : raw
}

export async function extractMetadata(proxy: PDFDocumentProxy): Promise<PdfMetadata> {
  const fields: MetadataField[] = []
  let hasXmpMetadata = false

  try {
    const { info, metadata } = await proxy.getMetadata()
    const record = (info ?? {}) as Record<string, unknown>

    for (const { key, label, isDate } of INFO_FIELDS) {
      const value = stringifyValue(record[key])
      if (value) fields.push({ key, label, value: isDate ? formatPdfDate(value) : value })
    }

    const custom = record.Custom
    if (custom && typeof custom === 'object') {
      for (const [key, raw] of Object.entries(custom as Record<string, unknown>)) {
        const value = stringifyValue(raw)
        if (value) fields.push({ key: `Custom:${key}`, label: `Custom “${key}”`, value })
      }
    }

    if (metadata) {
      hasXmpMetadata = true
      for (const { key, label } of XMP_FIELDS) {
        const value = stringifyValue(metadata.get(key))
        const duplicate = fields.some((f) => f.value === value)
        if (value && !duplicate) fields.push({ key: `XMP:${key}`, label, value })
      }
    }
  } catch {
    // Unreadable metadata is treated as absent; it is never copied anyway.
  }

  const [attachments, formFields, hasJavaScript] = await Promise.all([
    proxy.getAttachments().catch(() => null),
    proxy.getFieldObjects().catch(() => null),
    proxy.hasJSActions().catch(() => false),
  ])

  return {
    fields,
    hidden: {
      hasXmpMetadata,
      attachmentCount: attachments ? attachments.size ?? Object.keys(attachments).length : 0,
      formFieldCount: formFields ? formFields.size ?? Object.keys(formFields).length : 0,
      hasJavaScript,
    },
  }
}

/** Absolute pdf.js rotation for a page: its own /Rotate plus the user's rotation. */
export function effectiveRotation(page: PDFPageProxy, userRotation: Rotation): number {
  return (page.rotate + userRotation) % 360
}

/** Renders a small JPEG thumbnail and returns a blob URL the caller must revoke. */
export async function renderThumbnail(
  proxy: PDFDocumentProxy,
  item: PageItem,
  targetWidth = 240,
): Promise<string> {
  const page = await proxy.getPage(item.sourceIndex + 1)
  const rotation = effectiveRotation(page, item.rotation)
  const unscaled = page.getViewport({ scale: 1, rotation })
  const viewport = page.getViewport({ scale: targetWidth / unscaled.width, rotation })

  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context unavailable')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  await page.render({ canvas, canvasContext: ctx, viewport }).promise

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.8),
  )
  canvas.width = 0
  canvas.height = 0
  if (!blob) throw new Error('Thumbnail encoding failed')
  return URL.createObjectURL(blob)
}

/** Destroys the document via its loading task, which also tears down its worker transport. */
export async function destroyPdf(source: SourceFile): Promise<void> {
  await source.proxy.loadingTask.destroy().catch(() => undefined)
}
