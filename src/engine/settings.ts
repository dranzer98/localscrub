import type {
  CompressionLevel,
  CompressionProfile,
  ExportSettings,
  WorkflowPreset,
} from '../types/pdf'

export const COMPRESSION_PROFILES: Record<CompressionLevel, CompressionProfile> = {
  high: {
    level: 'high',
    label: 'High Quality',
    hint: 'Crisp text, largest files',
    quality: 0.92,
    scale: 2.0,
  },
  balanced: {
    level: 'balanced',
    label: 'Balanced',
    hint: 'Sharp and reasonably small',
    quality: 0.75,
    scale: 2.0,
  },
  small: {
    level: 'small',
    label: 'Small File',
    hint: 'Under 5MB for most packets',
    quality: 0.55,
    scale: 1.5,
  },
}

export const COMPRESSION_ORDER: CompressionLevel[] = ['high', 'balanced', 'small']

/** Last-resort profile used when a size target is still exceeded. */
export const FALLBACK_PROFILE = { quality: 0.45, scale: 1.1 }

export const DEFAULT_SETTINGS: ExportSettings = {
  flattenMode: 'all',
  compression: 'balanced',
  stripMetadata: true,
  targetMaxBytes: null,
}

export const WORKFLOW_PRESETS: WorkflowPreset[] = [
  {
    id: 'loan-packet',
    label: 'Apartment / Loan Packet',
    description: 'Strip metadata, flatten every page, balanced compression',
    settings: {
      flattenMode: 'all',
      compression: 'balanced',
      stripMetadata: true,
      targetMaxBytes: null,
    },
  },
  {
    id: 'resume',
    label: 'Resume Privacy Scrub',
    description: 'Strip metadata, keep text selectable for ATS, high quality',
    settings: {
      flattenMode: 'redacted-only',
      compression: 'high',
      stripMetadata: true,
      targetMaxBytes: null,
    },
  },
  {
    id: 'portal-2mb',
    label: 'Strict Portal Limit (< 2MB)',
    description: 'Strip metadata with aggressive compression and a 2MB target',
    settings: {
      flattenMode: 'all',
      compression: 'small',
      stripMetadata: true,
      targetMaxBytes: 2 * 1024 * 1024,
    },
  },
]

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
