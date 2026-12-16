# LocalScrub

**[localscrub.app](https://localscrub.app)**: a 100% browser-based, zero-upload privacy toolkit for PDFs, images, and video.

Drop in PDFs (and phone photos), black out sensitive details, reorder/rotate/delete pages, and export a freshly
rebuilt PDF or image ZIP with hidden metadata wiped. Adjacent tools scrub photo EXIF/GPS and compress video with
ffmpeg.wasm. Your files are never uploaded: there is no backend and no analytics.

PDF and image tools run from this origin and keep working offline after the page has loaded. The video tool
downloads the FFmpeg engine from jsDelivr on first use (the WASM is too large to ship in the static build);
your video still never leaves the browser.

## Features

- **Three-step PDF workflow**: Add files → Arrange & Redact → Scrub & Export.
- **PII auto-detect**: regex scan of the PDF text layer for SSNs, Luhn-valid cards, emails, and phones, with one-click redact.
- **Image-to-PDF**: drop JPG/PNG/WebP beside PDFs; EXIF/GPS is stripped as pages are built.
- **PDF-to-image ZIP**: export scrubbed pages as high-res PNG or JPEG in a local ZIP (JSZip).
- **`/scrub-image`**: EXIF inspector, crop/resize presets (passport, visa, square), DPI, soft size targets, and blur/pixelate.
- **`/compress-video`**: ffmpeg.wasm shrinks MP4/MOV under Discord (10 MB) or email (25 MB) caps (engine fetched once from jsDelivr; video stays local).
- **Workflow presets**: *Apartment / Loan Packet*, *Resume Privacy Scrub*, *Strict Portal Limit* (custom size target, default 2 MB).
- **Destructive redaction**: boxes are stored as normalized (0..1) coordinates and burned into the page
  bitmap with `ctx.fillRect('#000000')` on a 2.0× (or 1.5×) canvas. The original text under a box is gone,
  not covered.
- **Page organizer**: merge multiple files, drag or arrow-key reorder, rotate 90°, delete.
- **Metadata inspector**: shows Author, Creator, Producer, dates, custom keys, XMP, attachments, form
  fields and JavaScript found in the originals. **Remove hidden metadata** is on by default; turn it off
  to keep document Info fields from the first file in the packet.
- **Clean rebuild**: a brand-new `pdf-lib` document. With metadata removal on, Title/Author/Subject/Keywords/Creator
  are emptied and Producer is set to `LocalScrub`. Choose **Flatten All Pages (Maximum Privacy)** or
  **Flatten Redacted Pages Only** (unredacted pages copied via `copyPages`, keeping selectable text for ATS systems).
- **Compression**: High Quality (JPEG 0.92), Balanced (0.75), Small File (0.55 at 1.5×), plus an optional
  portal size target. When chasing a size limit, LocalScrub walks a quality ladder and asks before
  entering aggressive compression, with a page preview so you can cancel or proceed.
- **Before vs. After summary**: original vs. scrubbed size and the list of removed metadata.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · `pdfjs-dist` · `pdf-lib` · `jszip` · `@ffmpeg/ffmpeg` · `lucide-react`

## Running locally

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://127.0.0.1:4517
npm run build     # type-check + production bundle in dist/
npm run preview   # serve the production build at http://127.0.0.1:4518
npm run lint
```

`npm run dev` and `npm run build` first run `scripts/copy-pdfjs-assets.mjs`, which copies pdf.js standard
fonts, CMaps, ICC profiles and WASM image decoders into `public/pdfjs/` so they are served from the app's
own origin. The pdf.js worker is bundled through Vite's `?url` import.

## Privacy guarantees

- Production builds ship a Content-Security-Policy that keeps PDF/image work on this origin (`default-src 'self'`).
  The video route is allowed to fetch the FFmpeg engine from `cdn.jsdelivr.net` only; user files are never uploaded.
- `PDFDocumentProxy` instances are destroyed when files are removed or the session is reset, and every
  `URL.createObjectURL()` blob URL (thumbnails and downloads) is revoked as soon as it is no longer needed.

## Languages

English is the default at the root (`/`, `/pdf`, …). Five more locales use URL prefixes with no heavy i18n library:

| Code | Language | Example |
| --- | --- | --- |
| `en` | English | `/redact-pdf-offline` |
| `es` | Español | `/es/redact-pdf-offline` |
| `hi` | हिन्दी | `/hi/pdf` |
| `pt` | Português | `/pt/scrub-image` |
| `fr` | Français | `/fr/compress-video` |
| `de` | Deutsch | `/de/faq` |

Copy lives in `src/i18n/`. `DocumentMeta` sets `html[lang]`, canonical URLs, and `hreflang` alternates. The header language switcher and footer links keep you on the same tool path when you change language.

## Routes

| Path | Intent |
| --- | --- |
| `/` | Marketing home |
| `/pdf` | PDF studio |
| `/faq` | FAQ and use cases |
| `/privacy` | Printable “how this stays private” guide |
| `/redact-pdf-offline` | General offline redaction |
| `/apartment-application-packet` | Loan / apartment preset |
| `/resume-privacy-scrub` | Resume / ATS-friendly scrub |
| `/scrub-pdf-metadata` | Metadata removal |
| `/compress-pdf-under-2mb` | Portal size limit |
| `/scrub-image` | Image EXIF + crop studio |
| `/compress-video` | Local video compress |

## Project layout

```text
src/
├── types/pdf.ts                 # PageItem, RedactionBox (normalized), ExportSettings, …
├── routes.ts                    # SEO routes and preset deep links
├── pages/                       # Home, FAQ, /scrub-image, /compress-video
├── content/siteCopy.ts          # Shared FAQ and use-case copy
├── seo/DocumentMeta.tsx         # title / Open Graph / canonical / hreflang
├── i18n/                        # Lightweight locale catalogs + URL helpers
├── engine/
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

[MIT](./LICENSE)
