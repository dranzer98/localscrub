import { PDFDocument } from 'pdf-lib'
import { createId } from './pdfLoader'

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i

export function isImageFile(file: File): boolean {
  if (IMAGE_EXT.test(file.name)) return true
  return ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)
}

export function isSupportedImport(file: File): boolean {
  return (
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf') ||
    isImageFile(file)
  )
}

/**
 * Decodes an image through the browser canvas so EXIF/GPS/camera tags are
 * discarded, then wraps the pixels as a single-page PDF that loadPdf can open.
 */
export async function imageFileToPdf(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) throw new Error('Canvas 2D context unavailable')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0)

    const preferPng = file.type === 'image/png' || /\.png$/i.test(file.name)
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Image encode failed'))),
        preferPng ? 'image/png' : 'image/jpeg',
        0.92,
      )
    })
    canvas.width = 0
    canvas.height = 0

    const imgBytes = new Uint8Array(await blob.arrayBuffer())
    const pdf = await PDFDocument.create()
    const embedded = preferPng ? await pdf.embedPng(imgBytes) : await pdf.embedJpg(imgBytes)
    const page = pdf.addPage([embedded.width, embedded.height])
    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width: embedded.width,
      height: embedded.height,
    })
    pdf.setProducer('LocalScrub')
    pdf.setCreator('')
    pdf.setTitle('')
    pdf.setAuthor('')

    const pdfBytes = await pdf.save({ useObjectStreams: false })
    const stem = file.name.replace(/\.[^.]+$/, '') || `image-${createId('img')}`
    return new File([pdfBytes as BlobPart], `${stem}.pdf`, { type: 'application/pdf' })
  } finally {
    bitmap.close()
  }
}
