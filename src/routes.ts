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

/** Marketing home (not the PDF studio). */
export const HOME_ROUTE: AppRoute = {
  path: '/',
  presetId: null,
  title: 'LocalScrub | Free Offline PDF, Image, Video & Text Privacy Tools',
  description:
    'Redact PDFs, blur screenshots, strip photo locations, clean tracking links, and shrink videos right on your device. No sign-ups, no watermarks, and zero files uploaded.',
  h1: 'Private File Tools That Never Leave Your Browser.',
  lead:
    'Redact PDFs, blur screenshots, strip photo locations, clean tracking links, and shrink videos right on your device. No sign-ups, no watermarks, and zero files uploaded.',
  settings: DEFAULT_SETTINGS,
}

export const FAQ_ROUTE: AppRoute = {
  path: '/faq',
  presetId: null,
  title: 'How do I redact a PDF offline? LocalScrub FAQ',
  description:
    'Answers about zero-upload PDF redaction, metadata scrubbing, image-to-PDF, removing photo location tags, passport photo sizes, and local video compression.',
  h1: 'Frequently asked questions',
  lead:
    'How LocalScrub keeps files on your device, how redaction and compression work, and what the image and video tools can do.',
  settings: DEFAULT_SETTINGS,
}

export const PRIVACY_ROUTE: AppRoute = {
  path: '/privacy',
  presetId: null,
  title: 'How LocalScrub stays private: zero uploads explained',
  description:
    'A short printable guide: LocalScrub never uploads your PDFs, photos, or videos. Processing stays in your browser tab.',
  h1: 'How LocalScrub stays private',
  lead:
    'A one-page explanation you can print or share: files stay in your browser, blackouts destroy text, and closing the tab leaves nothing on a LocalScrub server.',
  settings: DEFAULT_SETTINGS,
}

/**
 * Tool deep links. Each path is also registered in LocalizedRoutes and covered
 * by the Cloudflare Workers SPA fallback (wrangler not_found_handling) so a
 * hard refresh or shared URL returns the app shell, not a bare 404.
 */
export const TOOL_ROUTES: AppRoute[] = [
  {
    path: '/scrub-image',
    presetId: null,
    title: 'Offline image privacy tools | LocalScrub',
    description:
      'Blur secrets, crop to passport or visa sizes, strip EXIF/GPS, and copy a clean image. Paste with Ctrl+V. Zero uploads.',
    h1: 'Blur secrets, crop to passport sizes, and wipe photo location offline.',
    lead:
      'Open a JPG, PNG, or WebP, or paste with Ctrl+V. Blur secrets with local OCR or by hand, crop to passport/visa and other size presets with DPI, wipe GPS and camera tags on export, then download or copy a clean image. Nothing is uploaded.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/scrub-text',
    presetId: null,
    title: 'Sanitize logs and AI prompts offline | LocalScrub',
    description:
      'Mask emails, phones, IPs, SSNs, cards, and API keys in logs, CSVs, or prompts before pasting into ChatGPT or Claude. Re-hydrate AI replies locally. Zero uploads.',
    h1: 'Sanitize text for AI, then restore real values locally.',
    lead:
      'Paste logs, JSON, CSV, or an AI prompt. LocalScrub replaces emails, phones, IPs, SSNs, cards, URLs, and API keys with reversible tokens like [EMAIL_1]. Copy the sanitized text into ChatGPT or Claude, then paste the reply here to restore the originals; mapping stays in this tab only.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/scrub-link',
    presetId: null,
    title: 'Strip tracking tags from links offline | LocalScrub',
    description:
      'Remove utm_*, fbclid, gclid, igshid, and other trackers from URLs. Clean Amazon, YouTube, Reddit, TikTok, and X share links. Paste a whole paragraph to scrub every link. Zero uploads.',
    h1: 'Strip tracking tags and clean share links offline.',
    lead:
      'Paste one URL or a whole message. LocalScrub removes campaign and click IDs (utm_*, fbclid, gclid, igshid, si, and more) and collapses messy Amazon/YouTube/Reddit/TikTok/X share URLs to clean canonical links, entirely in this tab.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/qr-code',
    presetId: null,
    title: 'Offline static QR code generator | LocalScrub',
    description:
      'Generate direct static QR codes for URLs, text, or Wi-Fi networks in your browser. No tracking redirects, never expires, never phones home. Download PNG or SVG.',
    h1: 'Make a static QR code that never phones home.',
    lead:
      'Create a direct QR for a URL, note, or Wi-Fi network (SSID + password). The code is generated in this tab only: no tracking redirects, no expiry service, and no account. Download PNG or SVG.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/scrub-audio',
    presetId: null,
    title: 'Clean voice notes offline | LocalScrub',
    description:
      'Strip ID3/metadata from m4a, mp3, wav, or ogg, trim silence, normalize volume, and export compact MP3 for email or Discord. Runs locally with ffmpeg.wasm. Zero uploads.',
    h1: 'Scrub voice notes: strip tags, trim silence, export MP3.',
    lead:
      'Drop an .m4a, .mp3, .wav, or .ogg. LocalScrub clears hidden metadata, optionally trims leading/trailing silence, normalizes loudness, and downloads a compact MP3, using the same local ffmpeg.wasm engine as the video tool. Your audio never uploads.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/compress-video',
    presetId: null,
    title: 'Shrink a video for Discord or email offline | LocalScrub',
    description:
      'Shrink MP4 and MOV files under Discord (10 MB) or email (25 MB) limits in your browser. Videos are never uploaded.',
    h1: 'Compress video locally under Discord and email limits.',
    lead:
      'On first use this page downloads a WebAssembly FFmpeg engine, then shrinks .mp4 or .mov clips to fit Discord, email, or a custom size cap. Your video never leaves the browser.',
    settings: DEFAULT_SETTINGS,
  },
]

/** PDF studio entry + SEO/preset deep links. */
export const PDF_ROUTES: AppRoute[] = [
  {
    path: '/pdf',
    presetId: null,
    title: 'Redact bank statements offline in your browser | LocalScrub',
    description:
      'Black out PDFs, convert photos to PDF with location tags removed, compress under portal limits, and export page images as a ZIP. Free, offline, zero uploads.',
    h1: 'Redact, compress, and build PDF packets without uploading them anywhere.',
    lead:
      'Black out account numbers, drop phone photos of IDs next to bank statements (location tags wiped), compress for strict portals, or export scrubbed pages as PNG/JPEG. Everything stays in this browser tab.',
    settings: DEFAULT_SETTINGS,
  },
  {
    path: '/redact-pdf-offline',
    presetId: null,
    title: 'Black out sensitive text in a PDF offline | LocalScrub',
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
    title: 'Prepare a lease or loan PDF packet offline | LocalScrub',
    description:
      'Merge bank statements with phone photos of IDs into one packet. Black out PII, strip location and PDF author info, make blackouts permanent, and compress offline for leasing portals.',
    h1: 'Apartment application PDF scrubber.',
    lead:
      'Built for leasing portals and loan packets: drop PDF statements plus JPG/PNG ID photos (location tags stripped), black out sensitive lines, make blackouts permanent, and compress so the packet fits upload limits without leaking private details.',
    settings: byId('loan-packet').settings,
  },
  {
    path: '/resume-privacy-scrub',
    presetId: 'resume',
    title: 'Clean resume PDF metadata for job portals | LocalScrub',
    description:
      'Strip author and software fingerprints from your resume PDF while keeping text selectable for ATS systems. Free and offline.',
    h1: 'Resume privacy scrub for ATS-friendly PDFs.',
    lead:
      'Remove who created the file from your resume while leaving pages without black boxes as selectable text so applicant-tracking systems can still read them.',
    settings: byId('resume').settings,
  },
  {
    path: '/scrub-pdf-metadata',
    presetId: 'resume',
    title: 'Remove who created a PDF for free offline | LocalScrub',
    description:
      'Remove PDF author, software name, and dates in your browser. Free metadata scrubber with zero uploads and no account required.',
    h1: 'Remove PDF author metadata for free.',
    lead:
      'Clear title, author, software name, and dates from a freshly rebuilt PDF. Nothing is uploaded; the scrub runs entirely on your device.',
    settings: byId('resume').settings,
  },
  {
    path: '/compress-pdf-under-2mb',
    presetId: 'portal-limit',
    title: 'Shrink a PDF under 2 MB for portals offline | LocalScrub',
    description:
      'Compress a PDF to fit strict portal upload limits (default 2 MB). Mix in photo pages, custom size target, quality warnings, zero uploads.',
    h1: 'Compress a PDF under a portal size limit.',
    lead:
      'Chase a custom upload cap (default 2 MB) with smaller quality settings. Add phone photos as PDF pages if needed, then LocalScrub warns you before quality drops too far and shows a preview so you can decide whether to proceed.',
    settings: byId('portal-limit').settings,
  },
]

/** @deprecated Prefer PDF_ROUTES; kept for Dropzone preset lookups. */
export const APP_ROUTES = PDF_ROUTES

export function matchPdfRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return PDF_ROUTES.find((r) => r.path === normalized) ?? PDF_ROUTES[0]
}

/** @deprecated Use matchPdfRoute for the PDF studio. */
export function matchRoute(pathname: string): AppRoute {
  return matchPdfRoute(pathname)
}

export function matchToolRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return TOOL_ROUTES.find((r) => r.path === normalized) ?? TOOL_ROUTES[0]
}

export function matchSiteRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/faq') return FAQ_ROUTE
  if (normalized === '/privacy') return PRIVACY_ROUTE
  return HOME_ROUTE
}

export function canonicalUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`
  return `${SITE_ORIGIN}${path}`
}

export function pathForPreset(presetId: string): string {
  return PDF_ROUTES.find((r) => r.presetId === presetId)?.path ?? '/pdf'
}
