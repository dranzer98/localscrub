# LocalScrub

**[localscrub.app](https://localscrub.app)**: a **pre-share privacy firewall** — stop leaking private data before you hit send.

Paste a screenshot, scrub a PDF, sanitize logs for AI, or strip GPS from photos. LocalScrub finds and destroys
hidden metadata and personal data **inside your browser** before you share it. There is no backend and no analytics:
your files and prompts are never uploaded.

## Everyday formats

1. **Screenshots & Images** (`/scrub-image`) — `Ctrl+V` clipboard paste, optional local OCR secret/PII scan, blur/pixelate, EXIF/GPS wipe, and **Copy clean image to clipboard**.
2. **Text & AI Prompt Sanitizer** (`/scrub-text`) — reversible masking of emails, phones, IPs, SSNs, cards, URLs, and API keys (`sk-`, `ghp_`, `AKIA`, `Bearer `) plus custom names; re-hydrate AI replies locally.
3. **Link Tracker Stripper** (`/scrub-link`) — strip `utm_*`, `fbclid`, `igshid`, and other trackers; clean Amazon/YouTube/Reddit/TikTok/X share URLs; scrub every link in a pasted paragraph.
4. **PDF Privacy Pipeline** (`/pdf`) — destructive redaction, metadata wipe, photo-to-PDF, portal compression, image ZIP export.
5. **Voice Note & Audio Cleaner** (`/scrub-audio`) — strip ID3/metadata, trim silence, normalize, export compact MP3 via the shared local `ffmpeg.wasm` loader.
6. **Video Shrinker** (`/compress-video`) — local `ffmpeg.wasm` size compression for Discord/email caps.
7. **Static QR Codes** (`/qr-code`) — direct URL/text/Wi-Fi QR with no tracking redirects; download PNG or SVG.

On the homepage, `Ctrl+V` with an image jumps straight into the screenshot guard; pasting plain text offers a one-click jump to `/scrub-text`.

## Features

- **Clipboard leak guard**: system screenshot → `Ctrl+V` → auto-scan / manual blur → copy clean PNG back into Slack, Discord, Reddit, or X.
- **Reversible text sanitizer**: deterministic tokens like `[EMAIL_1]` / `[API_KEY_1]`; mapping lives only in tab memory (cleared on Reset or tab close).
- **Three-step PDF workflow**: Add files → Arrange & Redact → Scrub & Export.
- **PII auto-detect** (PDF text layer): SSNs, Luhn-valid cards, emails, phones.
- **Image-to-PDF** with EXIF/GPS stripped; **PDF-to-image ZIP** for portals that reject PDFs.
- **Workflow presets**: Apartment / Loan Packet, Resume Privacy Scrub, Strict Portal Limit (default 2 MB).
- **Destructive redaction**: blackouts burned into page pixels, not layered annotations.
- **Local OCR** for screenshots via `tesseract.js` assets served from `/tesseract` (same origin, CSP-safe).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · `pdfjs-dist` · `pdf-lib` · `jszip` · `@ffmpeg/ffmpeg` · `tesseract.js` · `qrcode` · `lucide-react`

## Running locally

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://127.0.0.1:4517
npm run build     # type-check + production bundle in dist/
npm run preview   # serve the production build at http://127.0.0.1:4518
npm run lint
```

`npm run dev` and `npm run build` first run asset copy scripts:

- `scripts/copy-pdfjs-assets.mjs` → `public/pdfjs/`
- `scripts/copy-tesseract-assets.mjs` → `public/tesseract/` (worker, LSTM cores, `eng.traineddata.gz`)

Those folders are gitignored; they are regenerated on every build so OCR stays same-origin under `default-src 'self'`.

PDF and image tools keep working offline after the page has loaded. Video downloads the FFmpeg engine from jsDelivr
on first use of that route only; your video still never leaves the browser. Screenshot OCR language data is bundled
locally under `/tesseract`.

## Privacy guarantees

- Production builds ship a Content-Security-Policy that keeps work on this origin (`default-src 'self'`).
  The video route may fetch the FFmpeg engine from `cdn.jsdelivr.net` only; user files are never uploaded.
- OCR worker, WASM, and English traineddata are served from `/tesseract` on this origin.
- Text sanitizer maps and clipboard handoffs live in React/module memory only — never `localStorage`.

## Languages

English is the default at the root (`/`, `/pdf`, …). Five more locales use URL prefixes:

| Code | Language | Example |
| --- | --- | --- |
| `en` | English | `/scrub-text` |
| `es` | Español | `/es/scrub-text` |
| `hi` | हिन्दी | `/hi/scrub-image` |
| `pt` | Português | `/pt/pdf` |
| `fr` | Français | `/fr/compress-video` |
| `de` | Deutsch | `/de/faq` |

Copy lives in `src/i18n/`. `DocumentMeta` sets `html[lang]`, canonical URLs, and `hreflang` alternates.

## Routes

| Path | Intent |
| --- | --- |
| `/` | Pre-share privacy firewall home |
| `/scrub-image` | Clipboard screenshot & photo leak guard |
| `/scrub-text` | Reversible text / AI prompt sanitizer |
| `/scrub-link` | Tracking-parameter & share-link stripper |
| `/qr-code` | Offline static QR generator (URL / Wi-Fi) |
| `/scrub-audio` | Voice note metadata strip + silence trim |
| `/pdf` | PDF privacy pipeline |
| `/faq` | FAQ and use cases |
| `/privacy` | Printable “how this stays private” guide |
| `/redact-pdf-offline` | General offline redaction |
| `/apartment-application-packet` | Loan / apartment preset |
| `/resume-privacy-scrub` | Resume / ATS-friendly scrub |
| `/scrub-pdf-metadata` | Metadata removal |
| `/compress-pdf-under-2mb` | Portal size limit |
| `/compress-video` | Local video compress |

## Project layout

```text
src/
├── types/pdf.ts                 # PageItem, RedactionBox (normalized), ExportSettings, …
├── routes.ts                    # SEO routes and preset deep links
├── pages/                       # Home, FAQ, scrub-image, scrub-text, compress-video
├── content/siteCopy.ts          # Shared FAQ and use-case copy
├── seo/DocumentMeta.tsx         # title / Open Graph / canonical / hreflang
├── i18n/                        # Lightweight locale catalogs + URL helpers
├── lib/clipboardHandoff.ts      # In-memory Ctrl+V handoff between routes
├── engine/
│   ├── textSanitizer.ts         # Reversible PII / secret masking
│   ├── imageSecretScan.ts       # Local OCR + secret pattern boxes
│   ├── pdfLoader.ts             # pdf.js loading, thumbnails, metadata extraction
│   ├── piiScanner.ts            # text-layer PII detection
│   ├── imageImport.ts           # image → PDF with EXIF stripped
│   ├── imageExport.ts           # scrubbed pages → ZIP
│   ├── redactionRenderer.ts     # high-DPI canvas rendering + pixel-burned redactions
│   ├── pdfExporter.ts           # pdf-lib rebuild, metadata wipe, download helper
│   ├── ffmpegLoader.ts          # lazy ffmpeg.wasm for /compress-video
│   ├── samplePdf.ts             # in-browser demo bank statement
│   ├── geometry.ts              # rotation math for normalized boxes
│   └── settings.ts              # compression profiles and workflow presets
├── components/                  # Header, Dropzone, PageGrid, RedactionCanvas, ExportPanel, …
└── App.tsx                      # 3-step PDF workflow state manager
```

## License

MIT — see [LICENSE](./LICENSE).
