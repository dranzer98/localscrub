/** Lightweight EXIF / XMP peek for smartphone photos (read-only; never uploaded). */

export interface GpsCoords {
  lat: number
  lon: number
}

export interface ExifReport {
  hasExif: boolean
  make: string | null
  model: string | null
  dateTime: string | null
  software: string | null
  orientation: number | null
  gps: GpsCoords | null
  /** Other interesting string tags found while walking IFDs. */
  extras: { label: string; value: string }[]
}

const emptyReport = (): ExifReport => ({
  hasExif: false,
  make: null,
  model: null,
  dateTime: null,
  software: null,
  orientation: null,
  gps: null,
  extras: [],
})

function readAscii(view: DataView, offset: number, length: number): string {
  let s = ''
  for (let i = 0; i < length; i++) {
    const c = view.getUint8(offset + i)
    if (c === 0) break
    s += String.fromCharCode(c)
  }
  return s.trim()
}

function rational(view: DataView, offset: number, little: boolean): number {
  const num = view.getUint32(offset, little)
  const den = view.getUint32(offset + 4, little)
  return den === 0 ? 0 : num / den
}

function gpsToDecimal(view: DataView, offset: number, little: boolean, ref: string): number {
  const d = rational(view, offset, little)
  const m = rational(view, offset + 8, little)
  const s = rational(view, offset + 16, little)
  let value = d + m / 60 + s / 3600
  if (ref === 'S' || ref === 'W') value = -value
  return value
}

/**
 * Parses JPEG APP1 EXIF when present. PNG/WebP typically have little or no
 * classic EXIF; those still benefit from canvas re-encode which drops metadata.
 */
export async function readExif(file: File): Promise<ExifReport> {
  const report = emptyReport()
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)
  if (bytes.length < 4) return report

  // JPEG SOI
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    // Non-JPEG: look for an "Exif" marker anyway (some WebP/PNG writers embed it).
    const text = new TextDecoder('latin1').decode(bytes.slice(0, Math.min(bytes.length, 256_000)))
    if (/Exif|GPS|xmp/i.test(text)) {
      report.hasExif = true
      report.extras.push({
        label: 'Embedded metadata',
        value: 'Present (re-encoding will strip it)',
      })
    }
    return report
  }

  let offset = 2
  while (offset + 4 < bytes.length) {
    if (bytes[offset] !== 0xff) break
    const marker = bytes[offset + 1]
    if (marker === 0xda /* SOS */) break
    const size = (bytes[offset + 2] << 8) | bytes[offset + 3]
    if (marker === 0xe1 /* APP1 */) {
      const start = offset + 4
      const end = offset + 2 + size
      parseApp1(bytes.subarray(start, end), report)
      break
    }
    offset += 2 + size
  }

  return report
}

function parseApp1(segment: Uint8Array, report: ExifReport): void {
  if (segment.length < 14) return
  const header = String.fromCharCode(...segment.subarray(0, 6))
  if (header !== 'Exif\0\0') {
    // May still be XMP
    const asText = new TextDecoder('utf-8', { fatal: false }).decode(segment.subarray(0, Math.min(segment.length, 512)))
    if (/xmp|XMP/i.test(asText)) {
      report.hasExif = true
      report.extras.push({ label: 'XMP', value: 'Present (will be stripped on export)' })
    }
    return
  }

  const view = new DataView(segment.buffer, segment.byteOffset + 6, segment.byteLength - 6)
  const little = view.getUint16(0) === 0x4949
  if (!little && view.getUint16(0) !== 0x4d4d) return
  if (view.getUint16(2, little) !== 0x002a) return

  report.hasExif = true
  const ifd0 = view.getUint32(4, little)
  const gpsPtr = walkIfd(view, ifd0, little, report, 'ifd0')
  if (gpsPtr) walkGps(view, gpsPtr, little, report)
}

function walkIfd(
  view: DataView,
  ifdOffset: number,
  little: boolean,
  report: ExifReport,
  which: 'ifd0' | 'exif',
): number | null {
  if (ifdOffset <= 0 || ifdOffset + 2 > view.byteLength) return null
  const count = view.getUint16(ifdOffset, little)
  let gpsOffset: number | null = null

  for (let i = 0; i < count; i++) {
    const entry = ifdOffset + 2 + i * 12
    if (entry + 12 > view.byteLength) break
    const tag = view.getUint16(entry, little)
    const type = view.getUint16(entry + 2, little)
    const num = view.getUint32(entry + 4, little)
    const valueOffset = entry + 8
    const unit = typeSize(type)
    const byteLen = unit * num
    const dataPos = byteLen <= 4 ? valueOffset : view.getUint32(valueOffset, little)

    if (tag === 0x010f && type === 2) report.make = readAscii(view, dataPos, byteLen)
    else if (tag === 0x0110 && type === 2) report.model = readAscii(view, dataPos, byteLen)
    else if (tag === 0x0131 && type === 2) report.software = readAscii(view, dataPos, byteLen)
    else if ((tag === 0x0132 || tag === 0x9003) && type === 2) {
      const v = readAscii(view, dataPos, byteLen)
      if (!report.dateTime) report.dateTime = v
    } else if (tag === 0x0112 && type === 3) {
      report.orientation = view.getUint16(valueOffset, little)
    } else if (tag === 0x8825) {
      gpsOffset = view.getUint32(valueOffset, little)
    } else if (tag === 0x8769 && which === 'ifd0') {
      const exifIfd = view.getUint32(valueOffset, little)
      walkIfd(view, exifIfd, little, report, 'exif')
    } else if (tag === 0xa431 && type === 2) {
      report.extras.push({ label: 'Body serial', value: readAscii(view, dataPos, byteLen) })
    } else if (tag === 0xa432 && type === 2) {
      report.extras.push({ label: 'Lens serial', value: readAscii(view, dataPos, byteLen) })
    }
  }

  return gpsOffset
}

function walkGps(view: DataView, ifdOffset: number, little: boolean, report: ExifReport): void {
  if (ifdOffset <= 0 || ifdOffset + 2 > view.byteLength) return
  const count = view.getUint16(ifdOffset, little)
  let latRef = 'N'
  let lonRef = 'E'
  let latOffset = 0
  let lonOffset = 0

  for (let i = 0; i < count; i++) {
    const entry = ifdOffset + 2 + i * 12
    if (entry + 12 > view.byteLength) break
    const tag = view.getUint16(entry, little)
    const type = view.getUint16(entry + 2, little)
    const num = view.getUint32(entry + 4, little)
    const valueOffset = entry + 8
    const unit = typeSize(type)
    const byteLen = unit * num
    const dataPos = byteLen <= 4 ? valueOffset : view.getUint32(valueOffset, little)

    if (tag === 1 && type === 2) latRef = readAscii(view, dataPos, byteLen) || 'N'
    else if (tag === 2 && type === 5) latOffset = dataPos
    else if (tag === 3 && type === 2) lonRef = readAscii(view, dataPos, byteLen) || 'E'
    else if (tag === 4 && type === 5) lonOffset = dataPos
  }

  if (latOffset && lonOffset) {
    report.gps = {
      lat: gpsToDecimal(view, latOffset, little, latRef),
      lon: gpsToDecimal(view, lonOffset, little, lonRef),
    }
  }
}

function typeSize(type: number): number {
  switch (type) {
    case 1:
    case 2:
    case 7:
      return 1
    case 3:
      return 2
    case 4:
    case 9:
      return 4
    case 5:
    case 10:
      return 8
    default:
      return 1
  }
}

/** Re-encodes an image through canvas so EXIF / GPS / serial tags are gone. */
export async function stripImageMetadata(
  file: File,
  format: 'image/jpeg' | 'image/png' = 'image/jpeg',
  quality = 0.92,
): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d', { alpha: format === 'image/png' })
    if (!ctx) throw new Error('Canvas 2D context unavailable')
    if (format !== 'image/png') {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.drawImage(bitmap, 0, 0)
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Encode failed'))),
        format,
        quality,
      )
    })
    const { width, height } = canvas
    canvas.width = 0
    canvas.height = 0
    return { blob, width, height }
  } finally {
    bitmap.close()
  }
}
