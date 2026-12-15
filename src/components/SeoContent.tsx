import { Link } from 'react-router-dom'

const USE_CASES = [
  {
    to: '/apartment-application-packet',
    title: 'Apartment and loan packets',
    body: 'Redact bank statement account numbers, flatten pages so text cannot be copied, strip PDF author metadata, and compress for leasing portals.',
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
]

const STEPS = [
  {
    title: 'Add PDFs locally',
    body: 'Drop one or more PDFs into your browser tab. Files stay in memory on your device; LocalScrub never uploads them.',
  },
  {
    title: 'Arrange and redact',
    body: 'Reorder, rotate, or delete pages. Click a page to draw blackout boxes. Redactions are burned into pixels so the original text is destroyed, not hidden under a layer.',
  },
  {
    title: 'Scrub and download',
    body: 'Inspect Author, Creator, Producer, and dates, choose flatten and compression settings, then download a freshly rebuilt PDF.',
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
]

/** Below-the-fold marketing and FAQ copy for humans and search crawlers. */
export function SeoContent() {
  return (
    <section className="mt-16 border-t border-slate-200 pt-14" aria-label="About LocalScrub">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Free offline PDF redaction and metadata scrubbing
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          LocalScrub is a zero-upload PDF privacy studio for people who need to redact bank statements,
          strip author metadata, flatten pages so text cannot be copied, and compress packets for strict
          portals, without trusting a SaaS uploader. The tools run entirely in this tab.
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
