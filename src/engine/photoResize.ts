/** Resize, crop, DPI, and soft size-target helpers for /scrub-image. */

export interface NormRect {
  x: number
  y: number
  width: number
  height: number
}

export interface PhotoPreset {
  id: string
  label: string
  /** Output pixel width; null keeps crop pixel width after scale=1. */
  width: number | null
  height: number | null
  /** Print density hint written into JPEG/PNG when set. */
  dpi: number | null
  /** Locked width/height aspect (pixel). null = free. */
  aspect: number | null
  hint?: string
}

export const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: 'original',
    label: 'Original size',
    width: null,
    height: null,
    dpi: null,
    aspect: null,
    hint: 'Keep the photo’s current pixel dimensions',
  },
  {
    id: 'us-passport',
    label: 'US passport / visa (2×2″)',
    width: 600,
    height: 600,
    dpi: 300,
    aspect: 1,
    hint: 'Common 2×2 inch size at 300 DPI (600×600 px). Check the official guide before submitting.',
  },
  {
    id: 'schengen',
    label: 'Schengen / EU (35×45 mm)',
    width: 413,
    height: 531,
    dpi: 300,
    aspect: 35 / 45,
    hint: '≈35×45 mm at 300 DPI. Layout rules vary by country; verify before filing.',
  },
  {
    id: 'uk-passport',
    label: 'UK passport (35×45 mm)',
    width: 413,
    height: 531,
    dpi: 300,
    aspect: 35 / 45,
    hint: 'Common UK digital size. Confirm current GOV.UK requirements.',
  },
  {
    id: 'canada-passport',
    label: 'Canada passport (50×70 mm)',
    width: 590,
    height: 826,
    dpi: 300,
    aspect: 50 / 70,
    hint: '≈50×70 mm at 300 DPI. Confirm IRCC photo rules.',
  },
  {
    id: 'india-passport',
    label: 'India passport (2×2″)',
    width: 600,
    height: 600,
    dpi: 300,
    aspect: 1,
    hint: 'Common 2×2 inch square. Confirm the latest passport-seva requirements.',
  },
  {
    id: 'square-1080',
    label: 'Square post (1080×1080)',
    width: 1080,
    height: 1080,
    dpi: null,
    aspect: 1,
  },
  {
    id: 'marketplace',
    label: 'Marketplace square (1200×1200)',
    width: 1200,
    height: 1200,
    dpi: null,
    aspect: 1,
  },
  {
    id: 'custom',
    label: 'Custom size',
    width: null,
    height: null,
    dpi: null,
    aspect: null,
  },
]

export const SIZE_TARGET_PRESETS = [
  { id: 'off', label: 'No limit', bytes: null as number | null },
  { id: '240kb', label: 'Under 240 KB', bytes: 240 * 1024 },
  { id: '500kb', label: 'Under 500 KB', bytes: 500 * 1024 },
  { id: '1mb', label: 'Under 1 MB', bytes: 1024 * 1024 },
] as const

export const FULL_CROP: NormRect = { x: 0, y: 0, width: 1, height: 1 }

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n))
}

/** Largest centered crop matching `aspect` (width/height in pixels). */
export function coverCropForAspect(imageW: number, imageH: number, aspect: number): NormRect {
  if (!(aspect > 0) || !(imageW > 0) || !(imageH > 0)) return { ...FULL_CROP }
  const imageAspect = imageW / imageH
  if (imageAspect > aspect) {
    const width = aspect / imageAspect
    return { x: (1 - width) / 2, y: 0, width, height: 1 }
  }
  const height = imageAspect / aspect
  return { x: 0, y: (1 - height) / 2, width: 1, height }
}

/** Constrain a free-drawn crop to a locked aspect ratio in image pixel space. */
export function constrainCropToAspect(
  crop: NormRect,
  imageW: number,
  imageH: number,
  aspect: number,
  anchor: 'start' | 'center' = 'start',
): NormRect {
  const pxW = Math.max(1, crop.width * imageW)
  let pxH = pxW / aspect
  let pxX = crop.x * imageW
  let pxY = crop.y * imageH

  if (pxH > imageH) {
    pxH = imageH
    const adjW = pxH * aspect
    if (anchor === 'center') pxX += (pxW - adjW) / 2
    return normalizePixelCrop(pxX, pxY, adjW, pxH, imageW, imageH)
  }
  if (pxY + pxH > imageH) pxY = Math.max(0, imageH - pxH)
  return normalizePixelCrop(pxX, pxY, pxW, pxH, imageW, imageH)
}

function normalizePixelCrop(
  pxX: number,
  pxY: number,
  pxW: number,
  pxH: number,
  imageW: number,
  imageH: number,
): NormRect {
  const width = clamp01(pxW / imageW)
  const height = clamp01(pxH / imageH)
  const x = clamp01(Math.min(pxX / imageW, 1 - width))
  const y = clamp01(Math.min(pxY / imageH, 1 - height))
  return { x, y, width, height }
}

export function cropPixelSize(crop: NormRect, imageW: number, imageH: number) {
  return {
    width: Math.max(1, Math.round(crop.width * imageW)),
    height: Math.max(1, Math.round(crop.height * imageH)),
  }
}

export interface BlurRegion {
  x: number
  y: number
  width: number
  height: number
}

/**
 * Crops, scales, burns blur regions (normalized on the full source), and encodes.
 * Soft size targets only apply to JPEG.
 */
export async function exportScrubbedPhoto(options: {
  source: CanvasImageSource
  sourceWidth: number
  sourceHeight: number
  crop: NormRect
  outWidth: number
  outHeight: number
  blurs: BlurRegion[]
  format: 'image/jpeg' | 'image/png'
  dpi?: number | null
  maxBytes?: number | null
  background?: string
}): Promise<{ blob: Blob; width: number; height: number; quality: number; metSizeTarget: boolean | null }> {
  const {
    source,
    sourceWidth,
    sourceHeight,
    crop,
    outWidth,
    outHeight,
    blurs,
    format,
    dpi = null,
    maxBytes = null,
    background = '#ffffff',
  } = options

  const sx = Math.round(crop.x * sourceWidth)
  const sy = Math.round(crop.y * sourceHeight)
  const sw = Math.max(1, Math.round(crop.width * sourceWidth))
  const sh = Math.max(1, Math.round(crop.height * sourceHeight))

  const canvas = document.createElement('canvas')
  canvas.width = outWidth
  canvas.height = outHeight
  const ctx = canvas.getContext('2d', { alpha: format === 'image/png' })
  if (!ctx) throw new Error('Canvas 2D context unavailable')

  if (format !== 'image/png') {
    ctx.fillStyle = background
    ctx.fillRect(0, 0, outWidth, outHeight)
  }
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, outWidth, outHeight)

  for (const blur of blurs) {
    // Blur coords are normalized on the full source; map into crop then output.
    const absLeft = blur.x
    const absTop = blur.y
    const absRight = blur.x + blur.width
    const absBottom = blur.y + blur.height
    const cropRight = crop.x + crop.width
    const cropBottom = crop.y + crop.height
    const left = Math.max(absLeft, crop.x)
    const top = Math.max(absTop, crop.y)
    const right = Math.min(absRight, cropRight)
    const bottom = Math.min(absBottom, cropBottom)
    if (right <= left || bottom <= top) continue

    const bx = ((left - crop.x) / crop.width) * outWidth
    const by = ((top - crop.y) / crop.height) * outHeight
    const bw = ((right - left) / crop.width) * outWidth
    const bh = ((bottom - top) / crop.height) * outHeight
    pixelate(ctx, bx, by, bw, bh)
  }

  const encode = async (quality: number) => {
    let blob = await canvasToBlob(canvas, format, quality)
    if (dpi && dpi > 0) {
      const bytes = new Uint8Array(await blob.arrayBuffer())
      const tagged = format === 'image/png' ? setPngDpi(bytes, dpi) : setJpegDpi(bytes, dpi)
      blob = new Blob([tagged as BlobPart], { type: format })
    }
    return blob
  }

  if (format === 'image/png' || !maxBytes) {
    const blob = await encode(0.92)
    canvas.width = 0
    canvas.height = 0
    return {
      blob,
      width: outWidth,
      height: outHeight,
      quality: 0.92,
      metSizeTarget: maxBytes ? blob.size <= maxBytes : null,
    }
  }

  // Soft size ladder: try high quality first, then step down.
  let best: { blob: Blob; quality: number } | null = null
  const steps = [0.92, 0.85, 0.75, 0.65, 0.55, 0.45, 0.35, 0.25]
  for (const q of steps) {
    const blob = await encode(q)
    best = { blob, quality: q }
    if (blob.size <= maxBytes) {
      canvas.width = 0
      canvas.height = 0
      return {
        blob,
        width: outWidth,
        height: outHeight,
        quality: q,
        metSizeTarget: true,
      }
    }
  }

  canvas.width = 0
  canvas.height = 0
  return {
    blob: best!.blob,
    width: outWidth,
    height: outHeight,
    quality: best!.quality,
    metSizeTarget: false,
  }
}

function pixelate(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  bw: number,
  bh: number,
): void {
  const x = Math.floor(bx)
  const y = Math.floor(by)
  const w = Math.ceil(bw)
  const h = Math.ceil(bh)
  if (w < 1 || h < 1) return
  const sw = Math.max(2, Math.floor(w / 14))
  const sh = Math.max(2, Math.floor(h / 14))
  const sample = document.createElement('canvas')
  sample.width = sw
  sample.height = sh
  const sctx = sample.getContext('2d')
  if (!sctx) return
  sctx.imageSmoothingEnabled = false
  sctx.drawImage(ctx.canvas, x, y, w, h, 0, 0, sw, sh)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(sample, 0, 0, sw, sh, x, y, w, h)
  ctx.imageSmoothingEnabled = true
  sample.width = 0
  sample.height = 0
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: string,
  quality: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Encode failed'))), format, quality)
  })
}

/** Patch JFIF density so print DPI is preserved without reintroducing EXIF GPS. */
export function setJpegDpi(input: Uint8Array, dpi: number): Uint8Array {
  if (input.length < 20 || input[0] !== 0xff || input[1] !== 0xd8) return input
  // Scan for APP0 JFIF
  let i = 2
  while (i + 8 < input.length) {
    if (input[i] !== 0xff) break
    const marker = input[i + 1]
    if (marker === 0xda) break
    const size = (input[i + 2] << 8) | input[i + 3]
    if (marker === 0xe0 && size >= 16) {
      const isJfif =
        input[i + 4] === 0x4a &&
        input[i + 5] === 0x46 &&
        input[i + 6] === 0x49 &&
        input[i + 7] === 0x46 &&
        input[i + 8] === 0x00
      if (isJfif) {
        const out = input.slice()
        out[i + 9] = 0x01 // density units: DPI
        out[i + 10] = (dpi >> 8) & 0xff
        out[i + 11] = dpi & 0xff
        out[i + 12] = (dpi >> 8) & 0xff
        out[i + 13] = dpi & 0xff
        return out
      }
    }
    i += 2 + size
  }
  return input
}

/** Set PNG pHYs chunk for DPI (pixels per meter). */
export function setPngDpi(input: Uint8Array, dpi: number): Uint8Array {
  if (input.length < 33) return input
  const ppm = Math.round(dpi / 0.0254)
  // Build pHYs chunk
  const data = new Uint8Array(9)
  const view = new DataView(data.buffer)
  view.setUint32(0, ppm)
  view.setUint32(4, ppm)
  data[8] = 1 // units: meter
  const type = new TextEncoder().encode('pHYs')
  const chunk = new Uint8Array(4 + 4 + 9 + 4)
  const chunkView = new DataView(chunk.buffer)
  chunkView.setUint32(0, 9)
  chunk.set(type, 4)
  chunk.set(data, 8)
  chunkView.setUint32(17, crc32Png(chunk.subarray(4, 17)))

  // Insert after IHDR (bytes 8..33 are signature+IHDR)
  const insertAt = 33
  const out = new Uint8Array(input.length + chunk.length)
  out.set(input.subarray(0, insertAt), 0)
  out.set(chunk, insertAt)
  out.set(input.subarray(insertAt), insertAt + chunk.length)
  return out
}

function crc32Png(buf: Uint8Array): number {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
  }
  return (c ^ 0xffffffff) >>> 0
}
