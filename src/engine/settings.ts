import type {
  CompressionLevel,
  CompressionProfile,
  ExportSettings,
  QualityStep,
  WorkflowPreset,
} from '../types/pdf'

export const COMPRESSION_PROFILES: Record<CompressionLevel, CompressionProfile> = {
  high: {
    level: 'high',
    label: 'Clearest',
    hint: 'Sharpest pages, largest download',
    quality: 0.92,
    scale: 2.0,
  },
  balanced: {
    level: 'balanced',
    label: 'Balanced',
    hint: 'Good clarity, smaller file',
    quality: 0.75,
    scale: 2.0,
  },
  small: {
    level: 'small',
    label: 'Smallest',
    hint: 'Fits most portals under ~5 MB',
    quality: 0.55,
    scale: 1.5,
  },
}

export const COMPRESSION_ORDER: CompressionLevel[] = ['high', 'balanced', 'small']

/**
 * Quality ladder used when chasing a portal size limit. Starts at the user's
 * chosen compression level and walks downward. Steps at or below
 * QUALITY_WARNING_THRESHOLD require an explicit user confirmation + preview.
 */
export const QUALITY_LADDER: QualityStep[] = [
  { quality: 0.92, scale: 2.0, label: 'High Quality' },
  { quality: 0.75, scale: 2.0, label: 'Balanced' },
  { quality: 0.55, scale: 1.5, label: 'Small File' },
  { quality: 0.45, scale: 1.2, label: 'Aggressive' },
  { quality: 0.35, scale: 1.0, label: 'Maximum compression' },
]

/**
 * Steps strictly below this JPEG quality (i.e. more aggressive than "Small File")
 * require a confirmation + preview before the export continues.
 */
export const QUALITY_WARNING_THRESHOLD = 0.55

/** Default portal upload cap used by the Strict Portal Limit preset. */
export const DEFAULT_PORTAL_LIMIT_BYTES = 2 * 1024 * 1024

export function ladderFromCompression(level: CompressionLevel): QualityStep[] {
  // high → index 0, balanced → 1, small → 2; lower ladder rungs follow.
  return QUALITY_LADDER.slice(COMPRESSION_ORDER.indexOf(level))
}

export function isWarningQuality(step: QualityStep): boolean {
  return step.quality < QUALITY_WARNING_THRESHOLD - 0.001
}

export const DEFAULT_SETTINGS: ExportSettings = {
  flattenMode: 'all',
  compression: 'balanced',
  stripMetadata: true,
  targetMaxBytes: null,
}

export const WORKFLOW_PRESETS: WorkflowPreset[] = [
  {
    id: 'loan-packet',
    label: 'Lease / loan packet',
    description: 'Remove file author info, make blackouts permanent on every page, medium file size',
    settings: {
      flattenMode: 'all',
      compression: 'balanced',
      stripMetadata: true,
      targetMaxBytes: null,
    },
  },
  {
    id: 'resume',
    label: 'Resume cleanup',
    description: 'Remove file author info, keep text selectable for job sites, high quality',
    settings: {
      flattenMode: 'redacted-only',
      compression: 'high',
      stripMetadata: true,
      targetMaxBytes: null,
    },
  },
  {
    id: 'portal-limit',
    label: 'Under portal limit',
    description: 'Smaller file with a custom size target (default 2 MB)',
    settings: {
      flattenMode: 'all',
      compression: 'small',
      stripMetadata: true,
      targetMaxBytes: DEFAULT_PORTAL_LIMIT_BYTES,
    },
  },
]

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function bytesToMegabytes(bytes: number): number {
  return bytes / (1024 * 1024)
}

export function megabytesToBytes(mb: number): number {
  return Math.round(mb * 1024 * 1024)
}
