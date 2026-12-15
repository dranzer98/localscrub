import type { ExportSettings } from './types/pdf'
import { DEFAULT_SETTINGS, WORKFLOW_PRESETS } from './engine/settings'

export const SITE_ORIGIN = 'https://localscrub.app'

export interface AppRoute {
  path: string
  presetId: string | null
  title: string
  description: string
  h1: string
  lead: string
  settings: ExportSettings
}

const byId = (id: string) => {
  const preset = WORKFLOW_PRESETS.find((p) => p.id === id)
  if (!preset) throw new Error(`Unknown preset ${id}`)
  return preset
}

export const TOOL_ROUTES: AppRoute[] = [
  {
    path: '/scrub-image',
    presetId: null,
    title: 'Scrub Image EXIF & Blur Faces Offline | LocalScrub',
    description:
      'Strip GPS, camera serials, and timestamps from smartphone photos, then blur faces, plates, or labels. 100% offline, zero uploads.',
    h1: 'Wipe photo metadata and blur private details offline.',
    lead:
      'Drop a JPG, PNG, or WebP to inspect GPS and camera tags, draw quick blur boxes over faces or shipping labels, and download a scrubbed image that never left this device.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/compress-video',
    presetId: null,
    title: 'Compress Video Offline for Discord & Email | LocalScrub',
    description:
      'Shrink MP4 and MOV files under Discord (10 MB) or email (25 MB) limits with ffmpeg.wasm in your browser. Videos are never uploaded.',
    h1: 'Compress video locally under Discord and email limits.',
    lead:
      'On first use this page downloads a WebAssembly FFmpeg engine, then shrinks .mp4 or .mov clips to fit Discord, email, or a custom size cap. Your video never leaves the browser.',
    settings: DEFAULT_SETTINGS,
  },
]

export const APP_ROUTES: AppRoute[] = [
  {
    path: '/',
    presetId: null,
    title: 'LocalScrub: Zero-upload PDF privacy studio',
    description:
      'Redact PDFs, strip author metadata, flatten pages, and compress packets entirely in your browser. Free, offline, and zero uploads.',
    h1: 'Redact, reorder and scrub PDFs without uploading them anywhere.',
    lead:
      'Black out account numbers, strip author and software fingerprints, and compress packets for strict portals. Everything runs in this browser tab. Close it and nothing remains.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/redact-pdf-offline',
    presetId: null,
    title: 'Redact a PDF Offline — Free Browser Tool | LocalScrub',
    description:
      'Permanently black out sensitive text in a PDF offline. Boxes are burned into pixels so the original text cannot be copied. No uploads.',
    h1: 'Redact a PDF offline in your browser.',
    lead:
      'Draw blackout boxes over SSNs, account numbers, and addresses. LocalScrub burns them into the page image so the text underneath is gone, not just covered.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/apartment-application-packet',
    presetId: 'loan-packet',
    title: 'Apartment Application PDF Scrubber — Redact & Compress Offline | LocalScrub',
    description:
      'Prepare bank statements and pay stubs for an apartment or loan packet. Redact sensitive lines, strip PDF author metadata, flatten pages, and compress offline.',
    h1: 'Apartment application PDF scrubber.',
    lead:
      'Built for leasing portals and loan packets: flatten every page, strip hidden metadata, and use balanced compression so your documents stay readable without leaking private details.',
    settings: byId('loan-packet').settings,
  },
  {
    path: '/resume-privacy-scrub',
    presetId: 'resume',
    title: 'Resume Privacy Scrub — Strip PDF Metadata, Keep Text Selectable | LocalScrub',
    description:
      'Strip author, creator, and software fingerprints from your resume PDF while keeping text selectable for ATS systems. Free and offline.',
    h1: 'Resume privacy scrub for ATS-friendly PDFs.',
    lead:
      'Remove Title, Author, Creator, and Producer metadata from your resume while leaving unredacted pages as selectable text so applicant-tracking systems can still read them.',
    settings: byId('resume').settings,
  },
  {
    path: '/scrub-pdf-metadata',
    presetId: 'resume',
    title: 'Remove PDF Author Metadata Free — Offline Metadata Scrubber | LocalScrub',
    description:
      'Remove PDF author, creator, producer, and dates in your browser. Free metadata scrubber with zero uploads and no account required.',
    h1: 'Remove PDF author metadata for free.',
    lead:
      'Clear Title, Author, Subject, Keywords, Creator, Producer, and dates from a freshly rebuilt PDF. Nothing is uploaded; the scrub runs entirely on your device.',
    settings: byId('resume').settings,
  },
  {
    path: '/compress-pdf-under-2mb',
    presetId: 'portal-limit',
    title: 'Compress PDF Under 2 MB for Portals — Offline | LocalScrub',
    description:
      'Compress and flatten a PDF to fit strict portal upload limits (default 2 MB). Custom size target, quality warnings, and zero uploads.',
    h1: 'Compress a PDF under a portal size limit.',
    lead:
      'Chase a custom upload cap (default 2 MB) with aggressive compression. LocalScrub warns you before quality drops too far and shows a preview so you can decide whether to proceed.',
    settings: byId('portal-limit').settings,
  },
]

export function matchRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return APP_ROUTES.find((r) => r.path === normalized) ?? APP_ROUTES[0]
}

export function matchToolRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return TOOL_ROUTES.find((r) => r.path === normalized) ?? TOOL_ROUTES[0]
}

export function canonicalUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`
  return `${SITE_ORIGIN}${path}`
}
