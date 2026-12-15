import type { PageItem, RedactionBox, Rotation } from '../types/pdf'

export function displaySize(page: PageItem): { width: number; height: number } {
  const swapped = page.rotation === 90 || page.rotation === 270
  return swapped
    ? { width: page.baseHeight, height: page.baseWidth }
    : { width: page.baseWidth, height: page.baseHeight }
}

export function nextRotation(rotation: Rotation): Rotation {
  return ((rotation + 90) % 360) as Rotation
}

/**
 * Maps a normalized box onto the same page content after the page turns 90°
 * clockwise: a point (x, y) moves to (1 - y, x).
 */
export function rotateBoxClockwise(box: RedactionBox): RedactionBox {
  return {
    id: box.id,
    x: 1 - box.y - box.height,
    y: box.x,
    width: box.height,
    height: box.width,
  }
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}
