import JSZip from 'jszip'
import type { PageItem, SourceFile } from '../types/pdf'
import { rasterizePage, releaseCanvas } from './redactionRenderer'

export type ImageExportFormat = 'png' | 'jpeg'

export interface ImageZipProgress {
  done: number
  total: number
  label: string
}

/**
 * Renders scrubbed pages (redactions burned in) as high-resolution images and
 * packages them into a ZIP for portals that reject PDF uploads.
 */
export async function exportPagesAsImageZip(options: {
  pages: PageItem[]
  files: SourceFile[]
  format: ImageExportFormat
  /** JPEG quality 0..1; ignored for PNG. */
  quality?: number
  /** Render scale relative to PDF points (2 ≈ 144 DPI). */
  scale?: number
  onProgress?: (progress: ImageZipProgress) => void
}): Promise<Uint8Array> {
  const { pages, files, format, quality = 0.92, scale = 2.5, onProgress } = options
  const byId = new Map(files.map((f) => [f.id, f]))
  const zip = new JSZip()
  const folder = zip.folder('localscrub-pages')
  if (!folder) throw new Error('Could not create ZIP folder')

  const pad = String(pages.length).length
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i]
    const file = byId.get(page.fileId)
    if (!file) continue

    onProgress?.({
      done: i,
      total: pages.length,
      label: `Rendering page ${i + 1} of ${pages.length}…`,
    })

    const { canvas } = await rasterizePage(file.proxy, page, scale)
    const blob = await new Promise<Blob | null>((resolve) => {
      if (format === 'png') canvas.toBlob(resolve, 'image/png')
      else canvas.toBlob(resolve, 'image/jpeg', quality)
    })
    releaseCanvas(canvas)
    if (!blob) throw new Error(`Failed to encode page ${i + 1}`)

    const name = `page-${String(i + 1).padStart(pad, '0')}.${format === 'png' ? 'png' : 'jpg'}`
    folder.file(name, blob)
    await new Promise<void>((r) => setTimeout(r, 0))
  }

  onProgress?.({ done: pages.length, total: pages.length, label: 'Building ZIP…' })
  const packed = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' })
  return packed
}

/** Triggers a local download for arbitrary bytes (ZIP, image, video). */
export function downloadBytes(bytes: Uint8Array, fileName: string, mime: string): void {
  const blob = new Blob([bytes as BlobPart], { type: mime })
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

export function imageZipFileName(pageCount: number, format: ImageExportFormat): string {
  const ext = format === 'png' ? 'png' : 'jpg'
  return `localscrub-${pageCount}p-${ext}.zip`
}
