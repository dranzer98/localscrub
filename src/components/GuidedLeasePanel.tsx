import { Check, Circle } from 'lucide-react'

export interface GuidedLeaseStatus {
  hasFiles: boolean
  hasRedactions: boolean
  hasSizeLimit: boolean
  hasDownloaded: boolean
}

interface GuidedLeasePanelProps {
  status: GuidedLeaseStatus
  onGoUpload: () => void
  onDetectPii: () => void
  onEnableSizeLimit: () => void
  onGoExport: () => void
  detecting?: boolean
}

const STEPS = [
  {
    key: 'files' as const,
    title: 'Add bank PDFs and ID photos',
    body: 'Drop statements and phone photos. Photos become PDF pages with location tags removed.',
  },
  {
    key: 'redact' as const,
    title: 'Black out account numbers',
    body: 'Auto-find SSNs, cards, emails, and phones, then review the black boxes.',
  },
  {
    key: 'size' as const,
    title: 'Set a portal size limit',
    body: 'Default 2 MB so leasing portals are less likely to reject the packet.',
  },
  {
    key: 'download' as const,
    title: 'Download the scrubbed packet',
    body: 'Burn blackouts into pages, remove who created the file, and save locally.',
  },
]

function doneFor(key: (typeof STEPS)[number]['key'], status: GuidedLeaseStatus): boolean {
  if (key === 'files') return status.hasFiles
  if (key === 'redact') return status.hasRedactions
  if (key === 'size') return status.hasSizeLimit
  return status.hasDownloaded
}

export function GuidedLeasePanel({
  status,
  onGoUpload,
  onDetectPii,
  onEnableSizeLimit,
  onGoExport,
  detecting,
}: GuidedLeasePanelProps) {
  const next = STEPS.find((s) => !doneFor(s.key, status)) ?? STEPS[STEPS.length - 1]

  return (
    <section
      className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      aria-labelledby="lease-wizard-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Guided lease packet
          </p>
          <h2 id="lease-wizard-heading" className="mt-1 text-lg font-semibold text-slate-900">
            Four checks before you send the packet
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Follow these in order. Everything still stays in this browser tab.
          </p>
        </div>
      </div>

      <ol className="mt-4 space-y-3">
        {STEPS.map((step, i) => {
          const done = doneFor(step.key, status)
          const active = step.key === next.key && !status.hasDownloaded
          return (
            <li
              key={step.key}
              className={`flex gap-3 rounded-xl border px-3 py-3 ${
                active
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : done
                    ? 'border-slate-100 bg-slate-50/80'
                    : 'border-slate-200 bg-white'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {done ? (
                  <Check className="size-5 text-emerald-600" aria-hidden />
                ) : (
                  <Circle className={`size-5 ${active ? 'text-emerald-600' : 'text-slate-300'}`} aria-hidden />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  {i + 1}. {step.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{step.body}</p>
                {active && (
                  <div className="mt-2.5">
                    {step.key === 'files' && (
                      <button
                        type="button"
                        onClick={onGoUpload}
                        className="inline-flex h-9 items-center rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        Add files
                      </button>
                    )}
                    {step.key === 'redact' && (
                      <button
                        type="button"
                        onClick={onDetectPii}
                        disabled={detecting}
                        className="inline-flex h-9 items-center rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                      >
                        {detecting ? 'Scanning…' : 'Find and black out PII'}
                      </button>
                    )}
                    {step.key === 'size' && (
                      <button
                        type="button"
                        onClick={onEnableSizeLimit}
                        className="inline-flex h-9 items-center rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        Use 2 MB portal limit
                      </button>
                    )}
                    {step.key === 'download' && (
                      <button
                        type="button"
                        onClick={onGoExport}
                        className="inline-flex h-9 items-center rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        Go to download
                      </button>
                    )}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
