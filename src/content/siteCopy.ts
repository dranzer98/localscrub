/** Goal-first cards for the marketing home (job language, not tool language). */
export const GOALS = [
  {
    to: '/apartment-application-packet',
    title: 'Prepare a lease or loan packet',
    body: 'Combine bank PDFs with phone photos of IDs, black out account numbers, and shrink the file for the portal.',
    cta: 'Start lease packet',
  },
  {
    to: '/resume-privacy-scrub',
    title: 'Clean a resume before applying',
    body: 'Remove who created the file and which app wrote it, while keeping text selectable for job portals.',
    cta: 'Scrub a resume',
  },
  {
    to: '/compress-pdf-under-2mb',
    title: 'Shrink a PDF under a size limit',
    body: 'Hit a custom upload cap (default 2 MB) with a quality preview before anything too aggressive.',
    cta: 'Set a size limit',
  },
  {
    to: '/scrub-pdf-metadata',
    title: 'Remove hidden PDF details',
    body: 'Clear author, software, and dates from a rebuilt PDF. The file never leaves this browser.',
    cta: 'Strip file info',
  },
  {
    to: '/scrub-image',
    title: 'Strip location from a photo',
    body: 'Wipe GPS and camera tags, crop to common form sizes, and blur faces or labels before you post or file.',
    cta: 'Open image studio',
  },
  {
    to: '/compress-video',
    title: 'Shrink a video for Discord or email',
    body: 'Compress MP4 or MOV under common caps. Encoding runs here; the clip is never uploaded.',
    cta: 'Open video tool',
  },
] as const

/** Longer SEO / FAQ use-case blurbs (linked from FAQ and sitemap-style lists). */
export const USE_CASES = GOALS.map(({ to, title, body }) => ({ to, title, body }))

export const PDF_STEPS = [
  {
    title: 'Add your files',
    body: 'Drop PDFs and phone photos into this tab. Audit mode flags fake blackouts, hidden names, and scripts. Nothing is uploaded.',
  },
  {
    title: 'Black out private details',
    body: 'Auto-detect SSNs, cards, emails, and phones, or draw boxes by hand. Blackouts are burned into the page so the text underneath is gone.',
  },
  {
    title: 'Download a clean copy',
    body: 'Review who created the file, then download a scrubbed PDF or a ZIP of page images for portals that reject PDFs.',
  },
] as const

export const IMAGE_TIP_STEPS = [
  {
    title: 'Open a photo',
    body: 'Choose a JPG, PNG, or WebP from your device. It stays in this tab.',
  },
  {
    title: 'Blur, crop, resize',
    body: 'Blur private spots, crop to passport or square sizes, and optionally aim for a soft file-size target.',
  },
  {
    title: 'Download',
    body: 'Save a new image with GPS and camera tags removed. Safe to close the tab after.',
  },
] as const

export const VIDEO_TIP_STEPS = [
  {
    title: 'Pick a clip',
    body: 'Drop an MP4, MOV, or similar file. It never leaves your browser.',
  },
  {
    title: 'Choose a size cap',
    body: 'Discord, email, or a custom MB limit. The first visit downloads the encoder once.',
  },
  {
    title: 'Compress and save',
    body: 'Wait for local encoding, then download the smaller file.',
  },
] as const

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Does LocalScrub upload my PDF?',
    a: 'No. Every operation runs in your browser with pdf.js and pdf-lib. Once the page has loaded, you can disconnect from the internet and keep working on PDFs and images.',
  },
  {
    q: 'What is Audit mode?',
    a: 'After you add a PDF, Audit mode runs a quick local check for hidden author names, older file versions, embedded scripts or attachments, and black boxes that still sit over selectable text. It explains why scrubbing helps; it does not upload the file.',
  },
  {
    q: 'How do I redact a bank statement offline?',
    a: 'Open the PDF studio, drop the statement, click the page, and drag black boxes over SSNs or account numbers. On export, choose Every page (maximum privacy) so the blacked-out text cannot be selected or recovered.',
  },
  {
    q: 'How do I remove PDF author metadata for free?',
    a: 'Leave Remove who created this file on (default) when you export. LocalScrub rebuilds the document and clears title, author, software name, and dates. Producer is set to LocalScrub.',
  },
  {
    q: 'Can I flatten a PDF so text cannot be copied?',
    a: 'Yes. Choose Every page (maximum privacy) under Make blackouts permanent. Each page becomes an image, so selectable text and hidden layers do not survive in the download.',
  },
  {
    q: 'How do I compress a PDF under 2 MB for a portal?',
    a: 'Choose the Under portal limit quick start, or turn on Stay under a portal upload limit and set your cap (default 2 MB). LocalScrub tries smaller quality settings and warns you with a preview before anything harsh.',
  },
  {
    q: 'Is redaction permanent?',
    a: 'Yes for flattened pages. Boxes are drawn as solid black pixels on a high-DPI canvas, then embedded as JPEG page images. The text under a box is not left as a hidden selectable layer.',
  },
  {
    q: 'Does this work on mobile?',
    a: 'Yes. The workflow is responsive. For large packets, a desktop browser usually finishes export faster because rasterizing pages is CPU-heavy.',
  },
  {
    q: 'Can LocalScrub detect PII automatically?',
    a: 'Yes. Use Detect PII on a page or Redact detected PII on the arrange step. LocalScrub scans the PDF text layer with patterns for SSNs, Luhn-valid card numbers, emails, and phone numbers, then adds redaction boxes you can review.',
  },
  {
    q: 'Can I export pages as images?',
    a: 'Yes. On the export step, choose PNG ZIP or JPEG ZIP. Scrubbed pages are rendered at high resolution and bundled locally with JSZip for portals that reject PDF uploads.',
  },
  {
    q: 'Can I convert JPG or PNG photos to PDF offline?',
    a: 'Yes. Drop JPG, PNG, or WebP files alongside PDFs. LocalScrub re-encodes each image (which strips GPS and camera EXIF), wraps it as a PDF page, and lets you merge it into the same packet before redacting and exporting.',
  },
  {
    q: 'Can I resize photos for passport or visa forms?',
    a: 'Yes. On the image studio, choose a size preset (for example US 2×2″ at 300 DPI), crop with aspect lock, optionally set a soft file-size target, and download. Presets match common pixel sizes; always confirm the official guide before filing.',
  },
  {
    q: 'Does video compression upload my file?',
    a: 'No. Encoding runs in your browser with ffmpeg.wasm. The encoder binary is downloaded from jsDelivr on first use of that page because it is too large to ship in the static app build; your video stays local.',
  },
]
