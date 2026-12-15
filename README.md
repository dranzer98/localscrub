# LocalScrub

**[localscrub.app](https://localscrub.app)**: a 100% browser-based, zero-upload privacy toolkit for PDFs, images, and video.

Drop in PDFs (and phone photos), black out sensitive details, reorder/rotate/delete pages, and export a freshly
rebuilt PDF or image ZIP with hidden metadata wiped. Adjacent tools scrub photo EXIF/GPS and compress video with
ffmpeg.wasm. Your files are never uploaded: there is no backend and no analytics. PDF and image tools run fully
from this origin (offline after load). The video tool downloads the FFmpeg engine from jsDelivr on first use
because Cloudflare Workers rejects the ~31 MB WASM as a static asset (25 MiB limit).

## Features

- **Three-step PDF workflow**: Add files → Arrange & Redact → Scrub & Export.
- **PII auto-detect**: regex scan of the PDF text layer for SSNs, Luhn-valid cards, emails, and phones, with one-click redact.
- **Image-to-PDF**: drop JPG/PNG/WebP beside PDFs; EXIF/GPS is stripped as pages are built.
- **PDF-to-image ZIP**: export scrubbed pages as high-res PNG or JPEG in a local ZIP (JSZip).
- **`/scrub-image`**: EXIF inspector + blur/pixelate studio for Marketplace-style photo posts.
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

## Deploy to localscrub.app (Cloudflare)

This is a static Vite app (`dist/`). It deploys as a Cloudflare Worker with static assets
(`wrangler.toml` → `[assets]`), then you attach the domain you already registered.

### Option A: Cloudflare dashboard (Git connected)

1. Open the project in [Workers & Pages](https://dash.cloudflare.com/509093cf65ed7204650865f320339d8d/workers-and-pages).
2. Keep these build settings (do **not** empty the deploy field; the dashboard often returns
   **Invalid request body** if you try):
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
3. Retry the deployment. After it succeeds, open **Custom domains** → add `localscrub.app`
   (and optionally `www.localscrub.app`). Because the domain is already on this account, DNS
   is usually configured for you.

### Canonical host (www → apex)

Pick one primary host so search engines do not split ranking. Recommended: redirect
`www.localscrub.app` → `https://localscrub.app`.

In Cloudflare: **Rules → Redirect Rules → Create rule**

- If hostname equals `www.localscrub.app`
- Then Dynamic redirect to `concat("https://localscrub.app", http.request.uri.path)`
  (or Static `https://localscrub.app/` for a simple apex-only redirect)
- Status code: `301`

Also submit `https://localscrub.app/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

### Option B: Deploy from your laptop

```bash
npm i -D wrangler
npx wrangler login
npm run deploy
```

## Privacy guarantees

- Production builds ship a strict `Content-Security-Policy` (`default-src 'self'`, `connect-src 'self' blob: data:`),
  so the browser itself blocks any request to another origin.
- `PDFDocumentProxy` instances are destroyed when files are removed or the session is reset, and every
  `URL.createObjectURL()` blob URL (thumbnails and downloads) is revoked as soon as it is no longer needed.

## SEO landing routes

| Path | Intent |
| --- | --- |
| `/` | Homepage |
| `/redact-pdf-offline` | General offline redaction |
| `/apartment-application-packet` | Loan / apartment preset |
| `/resume-privacy-scrub` | Resume / ATS-friendly scrub |
| `/scrub-pdf-metadata` | Metadata removal |
| `/compress-pdf-under-2mb` | Portal size limit |

Each route sets a unique title, meta description, canonical URL, and H1. `public/sitemap.xml`
and `public/robots.txt` list them for crawlers.

## Project layout

```text
src/
├── types/pdf.ts                 # PageItem, RedactionBox (normalized), ExportSettings, …
├── routes.ts                    # SEO routes and preset deep links
├── seo/DocumentMeta.tsx         # title / Open Graph / canonical updates
├── engine/
│   ├── pdfLoader.ts             # pdf.js loading, thumbnails, metadata extraction
│   ├── redactionRenderer.ts     # high-DPI canvas rendering + pixel-burned redactions
│   ├── pdfExporter.ts           # pdf-lib rebuild, metadata wipe, download helper
│   ├── samplePdf.ts             # in-browser demo bank statement
│   ├── geometry.ts              # rotation math for normalized boxes
│   └── settings.ts              # compression profiles and workflow presets
├── components/                  # Header, Dropzone, PageGrid, RedactionCanvas, ExportPanel, SeoContent
└── App.tsx                      # 3-step workflow state manager
```

## License

[MIT](./LICENSE)
