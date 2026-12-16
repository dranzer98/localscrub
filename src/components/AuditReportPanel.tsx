import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react'
import type { FileAuditReport, AuditSeverity } from '../engine/pdfAudit'

const SEVERITY: Record<
  AuditSeverity,
  { label: string; className: string; Icon: typeof ShieldAlert }
> = {
  high: {
    label: 'Needs scrubbing',
    className: 'border-rose-200 bg-rose-50 text-rose-900',
    Icon: ShieldAlert,
  },
  medium: {
    label: 'Worth scrubbing',
    className: 'border-amber-200 bg-amber-50 text-amber-950',
    Icon: AlertTriangle,
  },
  info: {
    label: 'Looks okay',
    className: 'border-slate-200 bg-slate-50 text-slate-700',
    Icon: Info,
  },
}

interface AuditReportPanelProps {
  reports: FileAuditReport[]
  loading?: boolean
  onContinue?: () => void
}

export function AuditReportPanel({ reports, loading, onContinue }: AuditReportPanelProps) {
  if (loading) {
    return (
      <section
        className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        aria-busy="true"
        aria-label="Auditing PDFs"
      >
        <p className="text-sm font-semibold text-slate-900">Checking your PDF for privacy risks…</p>
        <p className="mt-1 text-xs text-slate-500">
          Looking for fake blackouts, hidden names, older versions, and scripts. Files stay in this tab.
        </p>
      </section>
    )
  }

  if (!reports.length) return null

  const attention = reports.flatMap((r) =>
    r.findings.filter((f) => f.severity === 'high' || f.severity === 'medium'),
  ).length

  return (
    <section
      className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      aria-labelledby="audit-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Audit mode</p>
          <h2 id="audit-heading" className="mt-1 text-lg font-semibold text-slate-900">
            Quick privacy check
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {attention > 0
              ? `Found ${attention} reason${attention === 1 ? '' : 's'} this file should be scrubbed before you share it.`
              : 'No major red flags on a quick pass. You can still scrub for a freshly rebuilt download.'}
          </p>
        </div>
        {attention > 0 ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800">
            <AlertTriangle className="size-3.5" /> Scrub recommended
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="size-3.5" /> No urgent issues
          </span>
        )}
      </div>

      <ul className="mt-4 space-y-4">
        {reports.map((report) => (
          <li key={report.fileId}>
            <p className="truncate text-sm font-semibold text-slate-800" title={report.fileName}>
              {report.fileName}
            </p>
            <ul className="mt-2 space-y-2">
              {report.findings.map((finding) => {
                const meta = SEVERITY[finding.severity]
                return (
                  <li
                    key={`${report.fileId}-${finding.id}`}
                    className={`rounded-xl border px-3 py-3 ${meta.className}`}
                  >
                    <div className="flex gap-2">
                      <meta.Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">
                          <span className="sr-only">{meta.label}. </span>
                          {finding.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed opacity-90">{finding.detail}</p>
                        {finding.id !== 'clean' && (
                          <p className="mt-2 text-xs font-medium leading-relaxed">
                            Why scrub: {finding.whyScrub}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>

      {onContinue && (
        <button
          type="button"
          onClick={onContinue}
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Continue to arrange &amp; redact
        </button>
      )}
    </section>
  )
}
