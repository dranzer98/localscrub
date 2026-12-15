import { AlertTriangle, Check, X } from 'lucide-react'
import { formatBytes } from '../engine/settings'
import type { QualityGateRequest } from '../types/pdf'

interface QualityGateDialogProps {
  request: QualityGateRequest
  onProceed: () => void
  onCancel: () => void
}

export function QualityGateDialog({ request, onProceed, onCancel }: QualityGateDialogProps) {
  const { step, previousSize, targetBytes, previewDataUrl, previewPageNumber } = request

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quality-gate-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-4 sm:items-center"
    >
      <div className="flex max-h-[min(92dvh,880px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600">
              <AlertTriangle className="size-5" />
            </span>
            <div>
              <h2 id="quality-gate-title" className="font-semibold text-slate-900">
                Quality will drop to meet the size limit
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                The export is still {formatBytes(previousSize)} against a {formatBytes(targetBytes)} target.
                The next pass uses <span className="font-medium text-slate-700">{step.label}</span> (JPEG{' '}
                {Math.round(step.quality * 100)}%, {step.scale.toFixed(1)}×). Text and fine detail may look soft.
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-slate-100 px-5 py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Preview of page {previewPageNumber} at this quality
          </p>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <img
              src={previewDataUrl}
              alt={`Page ${previewPageNumber} compressed preview`}
              className="mx-auto max-h-[50dvh] w-auto max-w-full"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-200 px-5 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <X className="size-4" />
            Cancel export
          </button>
          <button
            type="button"
            onClick={onProceed}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Check className="size-4" />
            Proceed with lower quality
          </button>
        </div>
      </div>
    </div>
  )
}
