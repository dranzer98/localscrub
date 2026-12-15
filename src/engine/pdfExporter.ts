import { PDFDocument, PDFName, degrees } from 'pdf-lib'
import type {
  ExportProgress,
  ExportResult,
  ExportSettings,
  MetadataField,
  PageItem,
  QualityGateDecision,
  QualityGateRequest,
  QualityStep,
  SourceFile,
} from '../types/pdf'
import { ExportCancelledError } from '../types/pdf'
import { canvasToJpeg, rasterizePage, releaseCanvas } from './redactionRenderer'
import { COMPRESSION_PROFILES, isWarningQuality, ladderFromCompression } from './settings'

/** Page-level keys that can carry metadata, thumbnails or auto-run actions. */
const PAGE_KEYS_TO_STRIP = ['Metadata', 'PieceInfo', 'AA', 'Thumb', 'LastModified']

interface ExportInput {
  pages: PageItem[]
  files: SourceFile[]
  settings: ExportSettings
  onProgress?: (progress: ExportProgress) => void
  /** Called before the first below-threshold quality step when chasing a size target. */
  onQualityGate?: (request: QualityGateRequest) => Promise<QualityGateDecision>
}

interface RenderProfile {
  quality: number
  scale: number
  label?: string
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

async function renderQualityPreview(
  files: SourceFile[],
  pages: PageItem[],
  step: QualityStep,
): Promise<{ dataUrl: string; pageNumber: number }> {
  const page = pages[0]
  const file = files.find((f) => f.id === page.fileId)
  if (!file) throw new Error('Preview page is missing its source file.')
  const { canvas } = await rasterizePage(file.proxy, page, step.scale)
  const dataUrl = canvasToJpeg(canvas, step.quality)
  releaseCanvas(canvas)
  return { dataUrl, pageNumber: 1 }
}

function toResult(
  built: { bytes: Uint8Array; rasterized: number; copied: number },
  usedFiles: SourceFile[],
  pages: PageItem[],
  settings: ExportSettings,
  infoFields: MetadataField[],
  step: QualityStep,
  extras: {
    usedFallback: boolean
    qualityWarningAccepted: boolean
    metSizeTarget: boolean | null
    durationMs: number
  },
): ExportResult {
  return {
    bytes: built.bytes,
    originalSize: usedFiles.reduce((n, f) => n + f.size, 0),
    scrubbedSize: built.bytes.byteLength,
    pageCount: pages.length,
    rasterizedPages: built.rasterized,
    copiedPages: built.copied,
    stripMetadata: settings.stripMetadata,
    removedFields: settings.stripMetadata ? infoFields : [],
    keptFields: settings.stripMetadata ? [] : infoFields,
    removedHidden: describeHiddenContent(usedFiles, settings),
    usedFallback: extras.usedFallback,
    qualityStep: step,
    qualityWarningAccepted: extras.qualityWarningAccepted,
    metSizeTarget: extras.metSizeTarget,
    durationMs: extras.durationMs,
  }
}

/**
 * Rebuilds a brand-new PDF from the arranged pages. With a size target, walks a
 * quality ladder and asks the user (via onQualityGate) before entering the
 * aggressive-compression zone. Document Info is wiped when stripMetadata is on.
 */
export async function exportPdf(input: ExportInput): Promise<ExportResult> {
  const started = performance.now()
  const usedFileIds = new Set(input.pages.map((p) => p.fileId))
  const usedFiles = input.files.filter((f) => usedFileIds.has(f.id))
  const infoFields = collectInfoFields(usedFiles)
  const target = input.settings.targetMaxBytes
  const verb = input.settings.stripMetadata ? 'Scrubbing' : 'Exporting'

  // No size target: single pass at the chosen compression profile.
  if (target === null) {
    const step: QualityStep = {
      ...COMPRESSION_PROFILES[input.settings.compression],
      label: COMPRESSION_PROFILES[input.settings.compression].label,
    }
    const built = await buildDocument(input, step, verb)
    return toResult(built, usedFiles, input.pages, input.settings, infoFields, step, {
      usedFallback: false,
      qualityWarningAccepted: false,
      metSizeTarget: null,
      durationMs: performance.now() - started,
    })
  }

  const ladder = ladderFromCompression(input.settings.compression)
  let lastBuilt: { bytes: Uint8Array; rasterized: number; copied: number } | null = null
  let lastStep = ladder[0]
  let usedFallback = false
  let qualityWarningAccepted = false
  let warned = false

  for (const step of ladder) {
    if (isWarningQuality(step) && !warned) {
      warned = true
      const previousSize = lastBuilt?.bytes.byteLength ?? 0
      // Only gate if we already have a too-large result, or this is the first pass
      // and we're starting already in the warning zone.
      if (!lastBuilt || previousSize > target) {
        const preview = await renderQualityPreview(usedFiles, input.pages, step)
        input.onProgress?.({
          done: 0,
          total: input.pages.length,
          label: 'Waiting for quality confirmation…',
        })
        const decision = (await input.onQualityGate?.({
          step,
          previousSize: previousSize || target + 1,
          targetBytes: target,
          previewDataUrl: preview.dataUrl,
          previewPageNumber: preview.pageNumber,
        })) ?? 'proceed'
        if (decision === 'cancel') throw new ExportCancelledError()
        qualityWarningAccepted = true
      }
    }

    const passLabel = lastBuilt ? `Re-compressing (${step.label})` : verb
    lastBuilt = await buildDocument(input, step, passLabel)
    lastStep = step
    if (lastBuilt !== null && ladder[0] !== step) usedFallback = true

    if (lastBuilt.bytes.byteLength <= target || lastBuilt.rasterized === 0) {
      return toResult(lastBuilt, usedFiles, input.pages, input.settings, infoFields, step, {
        usedFallback,
        qualityWarningAccepted,
        metSizeTarget: lastBuilt.bytes.byteLength <= target,
        durationMs: performance.now() - started,
      })
    }
  }

  return toResult(lastBuilt!, usedFiles, input.pages, input.settings, infoFields, lastStep, {
    usedFallback,
    qualityWarningAccepted,
    metSizeTarget: lastBuilt!.bytes.byteLength <= target,
    durationMs: performance.now() - started,
  })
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
