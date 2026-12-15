# LocalScrub

**[localscrub.app](https://localscrub.app)**: a 100% browser-based, zero-upload PDF privacy and workflow studio.

Drop in one or more PDFs, black out sensitive details, reorder/rotate/delete pages, and export a freshly
rebuilt PDF with every piece of hidden metadata wiped. Nothing is uploaded: there is no backend, no CDN,
no analytics and no `fetch()` to any external server. Once the page has loaded you can go offline and it
keeps working.

## Features

- **Three-step workflow**: Add PDFs → Arrange & Redact → Scrub & Export.
- **Workflow presets**: *Apartment / Loan Packet*, *Resume Privacy Scrub*, *Strict Portal Limit (< 2MB)*.
- **Destructive redaction**: boxes are stored as normalized (0..1) coordinates and burned into the page
  bitmap with `ctx.fillRect('#000000')` on a 2.0× (or 1.5×) canvas. The original text under a box is gone,
  not covered.
- **Page organizer**: merge multiple files, drag or arrow-key reorder, rotate 90°, delete.
- **Metadata inspector**: shows Author, Creator, Producer, dates, custom keys, XMP, attachments, form
  fields and JavaScript found in the originals, struck through to show they will be wiped.
- **Clean rebuild**: a brand-new `pdf-lib` document with empty Title/Author/Subject/Keywords/Creator and
  Producer set to `LocalScrub`. Choose **Flatten All Pages (Maximum Privacy)** or **Flatten Redacted Pages
  Only** (unredacted pages copied via `copyPages`, keeping selectable text for ATS systems).
- **Compression**: High Quality (JPEG 0.92), Balanced (0.75), Small File (0.55 at 1.5×), plus an optional
  automatic 2 MB target with a lower-resolution retry.
- **Before vs. After summary**: original vs. scrubbed size and the list of removed metadata.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · `pdfjs-dist` · `pdf-lib` · `lucide-react`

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

## Deploy to localscrub.app (Cloudflare Pages)

This is a static Vite app (`dist/`). Host it on Cloudflare Pages and attach the domain you already
registered.

### Option A: Cloudflare dashboard (fastest)

1. Open [Cloudflare Pages](https://dash.cloudflare.com/509093cf65ed7204650865f320339d8d/pages) → **Create** → **Connect to Git**.
2. Pick `dranzer98/localscrub`, production branch `main`.
3. Build settings (important):
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Deploy command:** leave empty (do **not** use `npx wrangler deploy`)
   - **Build output directory:** `dist`
   - **Root directory:** `/`
4. Deploy. When the first deploy finishes, open **Custom domains** → **Set up a custom domain** → `localscrub.app` (and optionally `www.localscrub.app`). Because the domain is already on this Cloudflare account, DNS records are created for you.

If a deploy fails with `Missing entry-point to Worker script`, the project still has a Workers-style deploy command. Clear it under **Settings → Builds & deployments**, keep output directory `dist`, and retry.

### Option B: GitHub Actions

The workflow in `.github/workflows/deploy-cloudflare.yml` deploys on every push to `main`. Add these
repository secrets under **Settings → Secrets and variables → Actions**:

| Secret | Where to get it |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | `509093cf65ed7204650865f320339d8d` (from your dashboard URL) |
| `CLOUDFLARE_API_TOKEN` | [Create token](https://dash.cloudflare.com/profile/api-tokens) with **Account → Cloudflare Pages → Edit** |

Then either wait for the next push, or run **Actions → Deploy to Cloudflare Pages → Run workflow**. After
the Pages project exists, attach `localscrub.app` under the project's **Custom domains** tab the same way
as in option A.

### Option C: Deploy from your laptop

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

## Project layout

```text
src/
├── types/pdf.ts                 # PageItem, RedactionBox (normalized), ExportSettings, …
├── engine/
│   ├── pdfLoader.ts             # pdf.js loading, thumbnails, metadata extraction
│   ├── redactionRenderer.ts     # high-DPI canvas rendering + pixel-burned redactions
│   ├── pdfExporter.ts           # pdf-lib rebuild, metadata wipe, download helper
│   ├── geometry.ts              # rotation math for normalized boxes
│   └── settings.ts              # compression profiles and workflow presets
├── components/                  # Header, Dropzone, PageGrid, RedactionCanvas, ExportPanel
└── App.tsx                      # 3-step workflow state manager
```

## License

[MIT](./LICENSE)
