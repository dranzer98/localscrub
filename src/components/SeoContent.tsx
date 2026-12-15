import { Link } from 'react-router-dom'

const USE_CASES = [
  {
    to: '/apartment-application-packet',
    title: 'Apartment and loan packets',
    body: 'Merge bank statements with phone photos of IDs, redact account numbers, strip EXIF and PDF metadata, flatten pages, and compress for leasing portals.',
  },
  {
    to: '/resume-privacy-scrub',
    title: 'Resume privacy scrub',
    body: 'Remove creator and software fingerprints from a resume PDF while keeping text selectable for applicant-tracking systems.',
  },
  {
    to: '/compress-pdf-under-2mb',
    title: 'Strict portal size limits',
    body: 'Compress and flatten a PDF under a custom upload cap (default 2 MB) with quality warnings before aggressive compression.',
  },
  {
    to: '/scrub-pdf-metadata',
    title: 'Strip hidden PDF metadata',
    body: 'Clear Title, Author, Creator, Producer, and dates from a freshly rebuilt PDF without uploading the file to a server.',
  },
  {
    to: '/scrub-image',
    title: 'Image EXIF, crop, and blur studio',
    body: 'Wipe GPS and camera tags, crop to passport or Marketplace sizes with DPI, soft file-size targets, and blur faces or labels before posting or filing.',
  },
  {
    to: '/compress-video',
    title: 'Local video shrinker',
    body: 'Compress MP4 and MOV files under Discord (10 MB) or email (25 MB) limits with ffmpeg.wasm loaded only on that route.',
  },
]

const STEPS = [
  {
    title: 'Add PDFs or images locally',
    body: 'Drop PDFs and phone photos into your browser tab. Images become PDF pages with EXIF stripped. Files stay in memory; LocalScrub never uploads them.',
  },
  {
    title: 'Arrange and redact',
    body: 'Auto-detect SSNs, cards, emails, and phones, or draw blackout boxes by hand. Redactions are burned into pixels so the original text is destroyed, not hidden under a layer.',
  },
  {
    title: 'Scrub and download',
    body: 'Inspect Author, Creator, Producer, and dates, then download a scrubbed PDF or a ZIP of high-resolution page images for portals that reject PDFs.',
  },
]

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Does LocalScrub upload my PDF?',
    a: 'No. Every operation runs in your browser with pdf.js and pdf-lib. Once the page has loaded, you can disconnect from the internet and keep working.',
  },
  {
    q: 'How do I redact a bank statement offline?',
    a: 'Open LocalScrub, drop the statement, click the page, and drag black boxes over SSNs or account numbers. On export, choose Flatten All Pages so the blacked-out text cannot be selected or recovered from a text layer.',
  },
  {
    q: 'How do I remove PDF author metadata for free?',
    a: 'Use Remove hidden metadata (on by default) when you export. LocalScrub rebuilds the document and clears Title, Author, Subject, Keywords, Creator, and dates. Producer is set to LocalScrub.',
  },
  {
    q: 'Can I flatten a PDF so text cannot be copied?',
    a: 'Yes. Flatten All Pages (Maximum Privacy) rasterizes every page through a canvas pipeline, so selectable text and hidden layers do not survive in the download.',
  },
  {
    q: 'How do I compress a PDF under 2 MB for a portal?',
    a: 'Choose the Strict Portal Limit preset or turn on Enforce portal size limit and set your cap (default 2 MB). LocalScrub walks a quality ladder and warns you with a preview before aggressive compression.',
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
]

/** Below-the-fold marketing and FAQ copy for humans and search crawlers. */
export function SeoContent() {
  return (
    <section className="mt-16 border-t border-slate-200 pt-14" aria-label="About LocalScrub">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Free offline PDF redaction, compression, and image-to-PDF
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          LocalScrub is a zero-upload PDF privacy studio for people who need to redact bank statements,
          turn smartphone photos into PDF pages with EXIF stripped, flatten pages so text cannot be copied,
          compress packets under portal size limits, or export scrubbed pages as a PNG/JPEG ZIP, without
          trusting a SaaS uploader. The tools run entirely in this tab.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">How it works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Step {i + 1}</p>
              <h3 className="mt-1 text-base font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">Common use cases</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((item) => (
            <li key={item.to} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold text-slate-900">
                <Link to={item.to} className="hover:text-emerald-800">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">Privacy FAQ</h2>
        <dl className="mt-6 space-y-5">
          {FAQS.map((faq) => (
            <div key={faq.q} className="border-b border-slate-100 pb-5 last:border-0">
              <dt>
                <h3 className="text-base font-semibold text-slate-900">{faq.q}</h3>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
