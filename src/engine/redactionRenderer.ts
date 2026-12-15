import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import type { PageItem, RedactionBox } from '../types/pdf'
import { effectiveRotation } from './pdfLoader'

/** Keeps very large pages (posters, blueprints) within browser canvas limits. */
const MAX_CANVAS_SIDE = 8192
const MAX_CANVAS_AREA = 36_000_000

export interface RasterizedPage {
  canvas: HTMLCanvasElement
  /** Page size in PDF points (scale 1), matching the rendered orientation. */
  widthPt: number
  heightPt: number
}

function clampScale(widthPt: number, heightPt: number, scale: number): number {
  const sideLimit = MAX_CANVAS_SIDE / Math.max(widthPt, heightPt)
  const areaLimit = Math.sqrt(MAX_CANVAS_AREA / (widthPt * heightPt))
  return Math.min(scale, sideLimit, areaLimit)
}

/**
 * Paints solid black rectangles directly into the bitmap. Coordinates are
 * normalized, so they are expanded outward to whole pixels to guarantee that
 * no anti-aliased sliver of the original content survives at the edges.
 */
export function burnRedactions(
  ctx: CanvasRenderingContext2D,
  boxes: RedactionBox[],
  width: number,
  height: number,
): void {
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = '#000000'
  for (const box of boxes) {
    const left = Math.max(0, Math.floor(box.x * width) - 1)
    const top = Math.max(0, Math.floor(box.y * height) - 1)
    const right = Math.min(width, Math.ceil((box.x + box.width) * width) + 1)
    const bottom = Math.min(height, Math.ceil((box.y + box.height) * height) + 1)
    if (right > left && bottom > top) ctx.fillRect(left, top, right - left, bottom - top)
  }
  ctx.restore()
}

/**
 * Renders a page onto an offscreen canvas at the given scale (2.0 for export,
 * 1.5 for small files) and burns its redaction boxes into the pixels.
 */
export async function rasterizePage(
  proxy: PDFDocumentProxy,
  item: PageItem,
  scale: number,
): Promise<RasterizedPage> {
  const page = await proxy.getPage(item.sourceIndex + 1)
  const rotation = effectiveRotation(page, item.rotation)
  const base = page.getViewport({ scale: 1, rotation })
  const viewport = page.getViewport({
    scale: clampScale(base.width, base.height, scale),
    rotation,
  })

  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) throw new Error('Canvas 2D context unavailable')

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  await page.render({ canvas, canvasContext: ctx, viewport }).promise
  burnRedactions(ctx, item.redactions, canvas.width, canvas.height)

  return { canvas, widthPt: base.width, heightPt: base.height }
}

export function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): string {
  return canvas.toDataURL('image/jpeg', quality)
}

/** Frees the canvas backing store right away instead of waiting for GC. */
export function releaseCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 0
  canvas.height = 0
}

/**
 * Renders a page into a visible canvas for the redaction workspace, sized to
 * `cssWidth` CSS pixels and sharpened by the device pixel ratio. The returned
 * task can be cancelled when the user navigates away mid-render.
 */
export async function renderPreview(
  proxy: PDFDocumentProxy,
  item: PageItem,
  canvas: HTMLCanvasElement,
  cssWidth: number,
): Promise<{ task: RenderTask; cssHeight: number }> {
  const page = await proxy.getPage(item.sourceIndex + 1)
  const rotation = effectiveRotation(page, item.rotation)
  const base = page.getViewport({ scale: 1, rotation })
  const dpr = Math.min(window.devicePixelRatio || 1, 3)
  const cssScale = cssWidth / base.width
  const viewport = page.getViewport({
    scale: clampScale(base.width, base.height, cssScale * dpr),
    rotation,
  })

  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) throw new Error('Canvas 2D context unavailable')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const task = page.render({ canvas, canvasContext: ctx, viewport })
  return { task, cssHeight: base.height * cssScale }
}
