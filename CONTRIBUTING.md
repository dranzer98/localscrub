# Contributing to LocalScrub

Thanks for helping keep LocalScrub private and useful. Please read this before opening a pull request.

## Pull request rules

PRs must keep LocalScrub **100% client-side**:

- No new upload APIs, telemetry, analytics, or tracking pixels.
- No new external network requests for user files or personal data.
- Prefer same-origin assets under CSP `default-src 'self'`. If a large engine cannot ship as a static Worker asset (today: FFmpeg core on jsDelivr for video/audio), document the exception clearly and keep user media local.
- Do not introduce `localStorage` / remote persistence for sanitizer maps, redactionsctions, or clipboard handoffs.
- Do not use em dashes (Unicode U+2014) in UI copy or strings; use commas, colons, periods, or parentheses.

## Local setup

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://127.0.0.1:4517
npm run build     # type-check + production bundle in dist/
npm run lint
```

`npm run preview` serves the production build at `http://127.0.0.1:4518`.

`npm run dev` and `npm run build` run asset copy scripts first (see below).

## Asset copy scripts

These folders under `public/` are gitignored and regenerated on every build so heavy runtimes stay same-origin under CSP.

### `scripts/copy-pdfjs-assets.mjs`

Copies pdf.js runtime data from `node_modules/pdfjs-dist` into `public/pdfjs/`:

- `standard_fonts/`
- `cmaps/`
- `iccs/`
- `wasm/`

That keeps PDF rendering on our origin so the app does not need a CDN for pdf.js data files.

### `scripts/copy-tesseract-assets.mjs`

Prepares OCR for CSP `default-src 'self'`:

- Copies the tesseract.js worker and LSTM WASM cores into `public/tesseract/`.
- Downloads `eng.traineddata.gz` once (build-time only) if missing, then serves it from `/tesseract` at runtime.

Screenshot OCR therefore uses same-origin worker, WASM, and language data.

## Project layout

```text
src/
├── types/pdf.ts                 # PageItem, RedactionBox (normalized), ExportSettings, …
├── routes.ts                    # SEO routes and preset deep links
├── pages/                       # Home, FAQ, scrub-image, scrub-text, scrub-link, scrub-audio, QR, compress-video, privacy
├── content/siteCopy.ts          # Shared FAQ and use-case copy
├── content/privacyCopy.ts       # Privacy guide section copy
├── seo/DocumentMeta.tsx         # title / Open Graph / canonical / hreflang
├── seo/JsonLd.tsx               # Structured data helpers
├── i18n/                        # Locale catalogs, overlays, URL helpers
├── lib/clipboardHandoff.ts      # In-memory Ctrl+V handoff between routes
├── lib/firstVisitTip.ts         # First-visit tip state
├── engine/
│   ├── textSanitizer.ts         # Reversible PII / secret masking
│   ├── linkScrubber.ts          # Tracking-parameter and share-URL cleanup
│   ├── imageSecretScan.ts       # Local OCR + secret pattern boxes
│   ├── pdfLoader.ts             # pdf.js loading, thumbnails, metadata extraction
│   ├── pdfAudit.ts              # Local PDF audit checks
│   ├── piiScanner.ts            # text-layer PII detection
│   ├── imageImport.ts           # image → PDF with EXIF stripped
│   ├── imageExport.ts           # scrubbed pages → ZIP
│   ├── photoResize.ts           # Photo crop / size presets
│   ├── exif.ts                  # EXIF / GPS helpers
│   ├── redactionRenderer.ts     # high-DPI canvas rendering + pixel-burned redaction
│   ├── pdfExporter.ts           # pdf-lib rebuild, metadata wipe, download helper
│   ├── ffmpegLoader.ts          # lazy ffmpeg.wasm for audio/video routes
│   ├── samplePdf.ts             # in-browser demo bank statement
│   ├── geometry.ts              # rotation math for normalized boxes
│   └── settings.ts              # compression profiles and workflow presets
├── components/                  # Header, BrandMark, Dropzone, PageGrid, RedactionCanvas, ExportPanel, …
├── main.tsx                     # App entry
├── index.css                    # Global styles
└── App.tsx                      # 3-step PDF workflow state manager
```

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · `pdfjs-dist` · `pdf-lib` · `jszip` · `@ffmpeg/ffmpeg` · `tesseract.js` · `qrcode` · `lucide-react`

## Questions

Open a GitHub issue with the bug or feature templates under `.github/ISSUE_TEMPLATE/`.
