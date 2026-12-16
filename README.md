# LocalScrub

**Live site:** [https://localscrub.app](https://localscrub.app)

Free offline privacy tools that run entirely in your browser. There is no LocalScrub backend, no accounts, and no analytics. Your files and prompts are never uploaded.

## Core privacy tools

1. **Screenshots & images** (`/scrub-image`): paste with `Ctrl+V`, optional local OCR for secrets/PII, blur, wipe EXIF/GPS, copy a clean image back to the clipboard.
2. **Text & AI prompt sanitizer** (`/scrub-text`): mask emails, phones, IPs, SSNs, cards, URLs, and API keys with reversible tokens; restore AI replies in this tab only.
3. **Link tracker stripper** (`/scrub-link`): remove `utm_*`, `fbclid`, `igshid`, and similar trackers; clean common share URLs.
4. **PDF privacy pipeline** (`/pdf`): destructive redaction, metadata wipe, photo-to-PDF, portal compression, page-image ZIP export.
5. **Voice note & audio cleaner** (`/scrub-audio`): strip ID3/metadata, trim silence, normalize, export MP3 locally.
6. **Video shrinker** (`/compress-video`): compress video in-browser for Discord/email size caps.
7. **Static QR codes** (`/qr-code`): direct URL/text/Wi-Fi QR with no tracking redirects; download PNG or SVG.

## Zero-upload and CSP guarantees

- User files stay in tab memory. LocalScrub does not upload PDFs, photos, audio, video, or clipboard content to a LocalScrub server.
- Production builds inject a Content-Security-Policy with `default-src 'self'` so document work stays on this origin. See `vite.config.ts` for the full policy.
- PDF and OCR runtime assets are copied into `public/` and served same-origin (no CDN for those tools at runtime).
- The video/audio FFmpeg engine may load from `cdn.jsdelivr.net` on first use of those routes (Cloudflare Workers static asset size limit). That fetch is the engine binary only; your media still never uploads.
- Text sanitizer maps and clipboard handoffs live in memory only (never `localStorage`).

For a printable explanation, see the in-app [privacy guide](https://localscrub.app/privacy).

## Developers

Setup, project layout, asset copy scripts, and contribution rules: **[CONTRIBUTING.md](./CONTRIBUTING.md)**.

## License

MIT; see [LICENSE](./LICENSE).
