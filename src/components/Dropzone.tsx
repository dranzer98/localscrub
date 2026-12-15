import { Check, FileLock2, FileUp, Loader2 } from 'lucide-react'
import { useRef, useState, type DragEvent, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { pathForPreset } from '../routes'
import { WORKFLOW_PRESETS } from '../engine/settings'

interface DropzoneProps {
  onFiles: (files: File[]) => void
  onSample: () => void
  activePresetId: string | null
  loading: boolean
  sampleLoading?: boolean
  compact?: boolean
}

export function Dropzone({
  onFiles,
  onSample,
  activePresetId,
  loading,
  sampleLoading,
  compact,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const dragDepth = useRef(0)
  const busy = loading || sampleLoading

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragDepth.current = 0
    setDragging(false)
    const files = Array.from(event.dataTransfer.files)
    if (files.length) onFiles(files)
  }

  const handleSampleClick = (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    if (!busy) onSample()
  }

  return (
    <div className="space-y-5">
      {!compact && (
        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            What are you preparing?
          </p>
          <div className="flex flex-wrap gap-2" role="navigation" aria-label="Quick-start presets">
            {WORKFLOW_PRESETS.map((preset) => {
              const active = preset.id === activePresetId
              return (
                <Link
                  key={preset.id}
                  to={pathForPreset(preset.id)}
                  title={preset.description}
                  aria-current={active ? 'page' : undefined}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {active && <Check className="size-4" />}
                  {preset.label}
                </Link>
              )
            })}
          </div>
          <p className="mt-2 min-h-5 text-sm text-slate-500">
            {WORKFLOW_PRESETS.find((p) => p.id === activePresetId)?.description ??
              'These set sensible defaults. You can change every option before you download.'}
          </p>
          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600">
            Example:{' '}
            <span className="font-medium text-slate-800">
              bank PDF + ID photo → black out account numbers → download under 2 MB
            </span>
          </p>
        </div>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label="Add PDF or image files"
        aria-busy={busy}
        onClick={() => !busy && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !busy) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault()
          dragDepth.current++
          setDragging(true)
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => {
          dragDepth.current = Math.max(0, dragDepth.current - 1)
          if (dragDepth.current === 0) setDragging(false)
        }}
        onDrop={handleDrop}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition ${
          compact ? 'gap-2 px-4 py-6' : 'gap-4 px-6 py-14 sm:py-20'
        } ${
          dragging
            ? 'border-emerald-500 bg-emerald-50/70'
            : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50/60'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            const files = Array.from(e.target.files ?? [])
            e.target.value = ''
            if (files.length) onFiles(files)
          }}
        />
        <span
          className={`grid place-items-center rounded-2xl ${
            compact ? 'size-10' : 'size-16'
          } ${dragging ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-emerald-400'}`}
        >
          {busy ? (
            <Loader2 className={`${compact ? 'size-5' : 'size-7'} animate-spin`} />
          ) : (
            <FileUp className={compact ? 'size-5' : 'size-7'} />
          )}
        </span>
        <div>
          <p className={`font-semibold text-slate-900 ${compact ? 'text-sm' : 'text-lg'}`}>
            {busy
              ? sampleLoading
                ? 'Building sample PDF…'
                : 'Reading files locally…'
              : dragging
                ? 'Drop to open in your browser'
                : 'Drop PDFs or images here'}
          </p>
          {!compact && (
            <p className="mt-1 text-sm text-slate-500">
              Mix bank-statement PDFs with phone photos of IDs. Photos become PDF pages and location tags are removed. Nothing leaves this device.
            </p>
          )}
        </div>
        {!compact && (
          <>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              <FileLock2 className="size-3.5 text-emerald-600" />
              Processed in browser memory: no server, no uploads, no tracking
            </p>
            <button
              type="button"
              onClick={handleSampleClick}
              disabled={busy}
              className="text-sm font-medium text-emerald-700 underline-offset-2 hover:text-emerald-800 hover:underline disabled:opacity-50"
            >
              Try with a sample PDF
            </button>
          </>
        )}
      </div>
    </div>
  )
}
