import { Check, X } from 'lucide-react'
import { useState } from 'react'

const STORAGE_PREFIX = 'localscrub-tip-dismissed-v1:'

export interface TipStep {
  title: string
  body: string
}

interface FirstVisitTipProps {
  /** Stable id so each tool remembers dismiss separately. */
  tipId: string
  heading?: string
  steps: readonly TipStep[]
}

export function FirstVisitTip({ tipId, heading = 'How this works', steps }: FirstVisitTipProps) {
  const storageKey = `${STORAGE_PREFIX}${tipId}`
  const [visible, setVisible] = useState(() => {
    try {
      return localStorage.getItem(storageKey) !== '1'
    } catch {
      return true
    }
  })

  if (!visible) return null

  const dismiss = () => {
    try {
      localStorage.setItem(storageKey, '1')
    } catch {
      /* private mode */
    }
    setVisible(false)
  }

  return (
    <aside
      className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm sm:p-5"
      aria-label={heading}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-emerald-950">{heading}</p>
          <p className="mt-0.5 text-xs text-emerald-900/80">
            Files stay in this browser tab. Nothing is uploaded to a server.
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-lg p-1.5 text-emerald-800/70 transition hover:bg-emerald-100 hover:text-emerald-950"
          aria-label="Dismiss tip"
        >
          <X className="size-4" />
        </button>
      </div>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-2.5 sm:block">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-[11px] font-bold text-white sm:mb-2">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-emerald-950">{step.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-emerald-900/85">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={dismiss}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950"
      >
        <Check className="size-3.5" /> Got it, hide this tip
      </button>
    </aside>
  )
}
