import type { PDFDocumentProxy } from 'pdfjs-dist'

/** Clockwise rotation applied by the user, on top of the page's own /Rotate. */
export type Rotation = 0 | 90 | 180 | 270

/**
 * A blackout rectangle stored in normalized (0..1) coordinates relative to the
 * page as it is displayed, i.e. after the page's intrinsic and user rotation.
 * Because the values are fractions, a box drawn on a small preview maps
 * exactly onto the high-DPI export canvas.
 */
export interface RedactionBox {
  id: string
  x: number
  y: number
  width: number
  height: number
}

export interface MetadataField {
  key: string
  label: string
  value: string
}

export interface HiddenContentReport {
  hasXmpMetadata: boolean
  attachmentCount: number
  formFieldCount: number
  hasJavaScript: boolean
}

export interface PdfMetadata {
  fields: MetadataField[]
  hidden: HiddenContentReport
}

export interface SourceFile {
  id: string
  name: string
  size: number
  /** Pristine copy of the original bytes (pdf.js detaches the buffer it is given). */
  bytes: Uint8Array
  proxy: PDFDocumentProxy
  pageCount: number
  metadata: PdfMetadata
}

export interface PageItem {
  id: string
  fileId: string
  /** 0-based page index inside the source file. */
  sourceIndex: number
  rotation: Rotation
  /** Size in PDF points at scale 1, already including the page's own /Rotate. */
  baseWidth: number
  baseHeight: number
  redactions: RedactionBox[]
}

export type FlattenMode = 'all' | 'redacted-only'

export type CompressionLevel = 'high' | 'balanced' | 'small'

export interface ExportSettings {
  flattenMode: FlattenMode
  compression: CompressionLevel
  /** When true (default), document Info fields are wiped from the rebuilt PDF. */
  stripMetadata: boolean
  /** When set, the exporter retries at a lower resolution if the result is larger. */
  targetMaxBytes: number | null
}

export interface CompressionProfile {
  level: CompressionLevel
  label: string
  hint: string
  quality: number
  scale: number
}

export interface WorkflowPreset {
  id: string
  label: string
  description: string
  settings: ExportSettings
}

export interface ExportResult {
  bytes: Uint8Array
  originalSize: number
  scrubbedSize: number
  pageCount: number
  rasterizedPages: number
  copiedPages: number
  stripMetadata: boolean
  removedFields: MetadataField[]
  keptFields: MetadataField[]
  removedHidden: string[]
  usedFallback: boolean
  durationMs: number
}

export interface ExportProgress {
  done: number
  total: number
  label: string
}
