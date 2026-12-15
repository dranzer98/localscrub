import { PDFDocument, PDFName, degrees } from 'pdf-lib'
import type {
  ExportProgress,
  ExportResult,
  ExportSettings,
  MetadataField,
  PageItem,
  SourceFile,
} from '../types/pdf'
import { canvasToJpeg, rasterizePage, releaseCanvas } from './redactionRenderer'
import { COMPRESSION_PROFILES, FALLBACK_PROFILE } from './settings'

/** Page-level keys that can carry metadata, thumbnails or auto-run actions. */
const PAGE_KEYS_TO_STRIP = ['Metadata', 'PieceInfo', 'AA', 'Thumb', 'LastModified']

interface ExportInput {
  pages: PageItem[]
  files: SourceFile[]
  settings: ExportSettings
  onProgress?: (progress: ExportProgress) => void
}

interface RenderProfile {
  quality: number
  scale: number
}

const yieldToBrowser = () => new Promise<void>((resolve) => setTimeout(resolve, 0))

export function pageNeedsRaster(page: PageItem, settings: ExportSettings): boolean {
  return settings.flattenMode === 'all' || page.redactions.length > 0
}

function wipeDocumentInfo(doc: PDFDocument): void {
  doc.setTitle('')
  doc.setAuthor('')
  doc.setSubject('')
  doc.setKeywords([])
  doc.setProducer('LocalScrub')
  doc.setCreator('')
}

/** Copies Info-dictionary fields from the first source that still has pages in the packet. */
async function applySourceMetadata(
  out: PDFDocument,
  primary: SourceFile,
  getLibDoc: (file: SourceFile) => Promise<PDFDocument | null>,
): Promise<void> {
  const source = await getLibDoc(primary)
  if (!source) {
    // Fall back to the values pdf.js already extracted if pdf-lib cannot load the bytes.
    for (const field of primary.metadata.fields) {
      if (field.key.startsWith('XMP:') || field.key.startsWith('Custom:')) continue
      switch (field.key) {
        case 'Title':
          out.setTitle(field.value)
          break
        case 'Author':
          out.setAuthor(field.value)
          break
        case 'Subject':
          out.setSubject(field.value)
          break
        case 'Keywords':
          out.setKeywords(field.value.split(',').map((k) => k.trim()).filter(Boolean))
          break
        case 'Creator':
          out.setCreator(field.value)
          break
        case 'Producer':
          out.setProducer(field.value)
          break
        default:
          break
      }
    }
    return
  }

  const title = source.getTitle()
  const author = source.getAuthor()
  const subject = source.getSubject()
  const keywords = source.getKeywords()
  const creator = source.getCreator()
  const producer = source.getProducer()
  const creationDate = source.getCreationDate()
  const modDate = source.getModificationDate()

  if (title) out.setTitle(title)
  if (author) out.setAuthor(author)
  if (subject) out.setSubject(subject)
  if (keywords) out.setKeywords(keywords.split(/\s*,\s*/).filter(Boolean))
  if (creator) out.setCreator(creator)
  if (producer) out.setProducer(producer)
  if (creationDate) out.setCreationDate(creationDate)
  if (modDate) out.setModificationDate(modDate)
}

async function buildDocument(
  { pages, files, settings, onProgress }: ExportInput,
  profile: RenderProfile,
  pass: string,
): Promise<{ bytes: Uint8Array; rasterized: number; copied: number }> {
  // updateMetadata:false stops pdf-lib from stamping its own Producer,
  // Creator and timestamps into the fresh document.
  const out = await PDFDocument.create({ updateMetadata: false })

  const filesById = new Map(files.map((f) => [f.id, f]))
  const libDocs = new Map<string, PDFDocument | null>()
  let rasterized = 0
  let copied = 0

  const getLibDoc = async (file: SourceFile): Promise<PDFDocument | null> => {
    if (!libDocs.has(file.id)) {
      try {
        libDocs.set(
          file.id,
          await PDFDocument.load(file.bytes, { ignoreEncryption: true, updateMetadata: false }),
        )
      } catch {
        libDocs.set(file.id, null)
      }
    }
    return libDocs.get(file.id) ?? null
  }

  if (settings.stripMetadata) {
    wipeDocumentInfo(out)
  } else {
    const primaryId = pages[0]?.fileId
    const primary = primaryId ? filesById.get(primaryId) : undefined
    if (primary) await applySourceMetadata(out, primary, getLibDoc)
  }

  for (const [index, item] of pages.entries()) {
    onProgress?.({ done: index, total: pages.length, label: `${pass} page ${index + 1} of ${pages.length}` })
    await yieldToBrowser()

    const file = filesById.get(item.fileId)
    if (!file) throw new Error('A page refers to a file that is no longer loaded.')

    const libDoc = pageNeedsRaster(item, settings) ? null : await getLibDoc(file)

    if (libDoc) {
      const [copiedPage] = await out.copyPages(libDoc, [item.sourceIndex])
      if (settings.stripMetadata) {
        for (const key of PAGE_KEYS_TO_STRIP) copiedPage.node.delete(PDFName.of(key))
      } else {
        // Still drop auto-run actions even when keeping document info.
        copiedPage.node.delete(PDFName.of('AA'))
      }
      const current = copiedPage.getRotation().angle
      copiedPage.setRotation(degrees((((current + item.rotation) % 360) + 360) % 360))
      out.addPage(copiedPage)
      copied++
      continue
    }

    const { canvas, widthPt, heightPt } = await rasterizePage(file.proxy, item, profile.scale)
    const jpeg = canvasToJpeg(canvas, profile.quality)
    releaseCanvas(canvas)

    const image = await out.embedJpg(jpeg)
    const page = out.addPage([widthPt, heightPt])
    page.drawImage(image, { x: 0, y: 0, width: widthPt, height: heightPt })
    rasterized++
  }

  onProgress?.({
    done: pages.length,
    total: pages.length,
    label: settings.stripMetadata ? 'Writing scrubbed PDF' : 'Writing PDF',
  })
  await yieldToBrowser()
  const bytes = await out.save({ useObjectStreams: true })
  return { bytes, rasterized, copied }
}

function collectInfoFields(files: SourceFile[]): MetadataField[] {
  const seen = new Set<string>()
  const fields: MetadataField[] = []
  for (const file of files) {
    for (const field of file.metadata.fields) {
      const signature = `${field.label}::${field.value}`
      if (!seen.has(signature)) {
        seen.add(signature)
        fields.push(field)
      }
    }
  }
  return fields
}

export function describeHiddenContent(files: SourceFile[], settings: ExportSettings): string[] {
  const xmp = files.filter((f) => f.metadata.hidden.hasXmpMetadata).length
  const attachments = files.reduce((n, f) => n + f.metadata.hidden.attachmentCount, 0)
  const formFields = files.reduce((n, f) => n + f.metadata.hidden.formFieldCount, 0)
  const javascript = files.some((f) => f.metadata.hidden.hasJavaScript)

  const items: string[] = []
  // The PDF is always rebuilt, so XMP streams and attachments never survive.
  if (xmp) items.push(`XMP metadata stream${xmp > 1 ? `s (${xmp} files)` : ''}`)
  if (attachments) items.push(`${attachments} embedded file attachment${attachments > 1 ? 's' : ''}`)
  if (javascript) items.push('Embedded JavaScript actions')
  if (formFields) {
    items.push(
      settings.flattenMode === 'all'
        ? `Interactive form data (${formFields} field${formFields > 1 ? 's' : ''})`
        : `Form structure (${formFields} field${formFields > 1 ? 's' : ''}) on flattened pages`,
    )
  }
  items.push('Document outline, page labels and edit history')
  return items
}

/**
 * Rebuilds a brand-new PDF from the arranged pages. Document Info fields are
 * wiped when stripMetadata is on (the default); otherwise Title/Author/etc.
 * are copied from the first file in the packet. XMP and attachments are never
 * carried over because the catalog is rebuilt from scratch.
 */
export async function exportPdf(input: ExportInput): Promise<ExportResult> {
  const started = performance.now()
  const usedFileIds = new Set(input.pages.map((p) => p.fileId))
  const usedFiles = input.files.filter((f) => usedFileIds.has(f.id))
  const base = COMPRESSION_PROFILES[input.settings.compression]
  const infoFields = collectInfoFields(usedFiles)

  let result = await buildDocument(input, base, input.settings.stripMetadata ? 'Scrubbing' : 'Exporting')
  let usedFallback = false

  const target = input.settings.targetMaxBytes
  if (target && result.bytes.byteLength > target && result.rasterized > 0) {
    const fallback = {
      quality: Math.min(base.quality, FALLBACK_PROFILE.quality),
      scale: Math.min(base.scale, FALLBACK_PROFILE.scale),
    }
    result = await buildDocument(input, fallback, 'Re-compressing')
    usedFallback = true
  }

  return {
    bytes: result.bytes,
    originalSize: usedFiles.reduce((n, f) => n + f.size, 0),
    scrubbedSize: result.bytes.byteLength,
    pageCount: input.pages.length,
    rasterizedPages: result.rasterized,
    copiedPages: result.copied,
    stripMetadata: input.settings.stripMetadata,
    removedFields: input.settings.stripMetadata ? infoFields : [],
    keptFields: input.settings.stripMetadata ? [] : infoFields,
    removedHidden: describeHiddenContent(usedFiles, input.settings),
    usedFallback,
    durationMs: performance.now() - started,
  }
}

export function scrubbedFileName(files: SourceFile[], stripMetadata = true): string {
  if (files.length === 1) {
    const stem = files[0].name.replace(/\.pdf$/i, '').replace(/[^\w.-]+/g, '-').slice(0, 80)
    return `${stem || 'document'}-${stripMetadata ? 'scrubbed' : 'exported'}.pdf`
  }
  return stripMetadata ? 'localscrub-packet.pdf' : 'localscrub-export.pdf'
}

/** Triggers a local download and revokes the blob URL immediately afterwards. */
export function downloadPdf(bytes: Uint8Array, fileName: string): void {
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.rel = 'noopener'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  try {
    anchor.click()
  } finally {
    anchor.remove()
    URL.revokeObjectURL(url)
  }
}
