import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileImage,
  FileSearch,
  Layers,
  Loader2,
  ScanLine,
  ShieldCheck,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { describeHiddenContent, pageNeedsRaster } from '../engine/pdfExporter'
import {
  COMPRESSION_ORDER,
  COMPRESSION_PROFILES,
  DEFAULT_PORTAL_LIMIT_BYTES,
  WORKFLOW_PRESETS,
  bytesToMegabytes,
  formatBytes,
  megabytesToBytes,
} from '../engine/settings'
import { PlainLabel } from './PlainLabel'
import { pathForPreset } from '../routes'
import type {
  ExportProgress,
  ExportResult,
  ExportSettings,
  FlattenMode,
  PageItem,
  SourceFile,
} from '../types/pdf'

interface ExportPanelProps {
  files: SourceFile[]
  pages: PageItem[]
  settings: ExportSettings
  activePresetId: string | null
  onSettingsChange: (settings: ExportSettings) => void
  onExport: () => void
  onDownloadAgain: () => void
  onExportImages: (format: 'png' | 'jpeg') => void
  exporting: boolean
  exportingImages: boolean
  progress: ExportProgress | null
  result: ExportResult | null
  error: string | null
}

export function ExportPanel({
  files,
  pages,
  settings,
  activePresetId,
  onSettingsChange,
  onExport,
  onDownloadAgain,
  onExportImages,
  exporting,
  exportingImages,
  progress,
  result,
  error,
}: ExportPanelProps) {
  const usedIds = new Set(pages.map((p) => p.fileId))
  const usedFiles = files.filter((f) => usedIds.has(f.id))
  const redactedPages = pages.filter((p) => p.redactions.length > 0).length
  const boxCount = pages.reduce((n, p) => n + p.redactions.length, 0)
  const rasterCount = pages.filter((p) => pageNeedsRaster(p, settings)).length
  const hiddenItems = describeHiddenContent(usedFiles, settings)
  const profile = COMPRESSION_PROFILES[settings.compression]
  const sliderIndex = COMPRESSION_ORDER.indexOf(settings.compression)

  const update = (patch: Partial<ExportSettings>) => onSettingsChange({ ...settings, ...patch })

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
      <section aria-labelledby="metadata-heading" className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600">
              <FileSearch className="size-5" />
            </span>
            <div>
              <h2 id="metadata-heading" className="font-semibold text-slate-900">
                Hidden metadata found in your files
              </h2>
              <p className="text-sm text-slate-500">
                {settings.stripMetadata
                  ? 'Details below will be wiped from the download. Turn off “Remove who created this file” to keep them.'
                  : 'Details below will be kept on the download (copied from the first file in the packet).'}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {usedFiles.map((file) => (
              <div key={file.id} className="rounded-xl border border-slate-200">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5">
                  <p className="min-w-0 truncate text-sm font-medium text-slate-800" title={file.name}>
                    {file.name}
                  </p>
                  <span className="shrink-0 text-xs text-slate-500">
                    {file.pageCount} page{file.pageCount > 1 ? 's' : ''} · {formatBytes(file.size)}
                  </span>
                </div>
                {file.metadata.fields.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-slate-500">
                    No document info fields detected. The export is still rebuilt from scratch.
                  </p>
                ) : (
                  <dl className="divide-y divide-slate-100">
                    {file.metadata.fields.map((field) => (
                      <div
                        key={field.key}
                        className="grid grid-cols-[110px_minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 sm:grid-cols-[140px_minmax(0,1fr)_auto]"
                      >
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                          {field.label}
                        </dt>
                        <dd
                          className={`truncate text-sm ${
                            settings.stripMetadata
                              ? 'text-slate-400 line-through decoration-rose-500/70 decoration-2'
                              : 'text-slate-700'
                          }`}
                          title={field.value}
                        >
                          {field.value}
                        </dd>
                        {settings.stripMetadata ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-200">
                            <EyeOff className="size-3" />
                            <span className="hidden sm:inline">Will be wiped</span>
                            <span className="sm:hidden">Wiped</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                            <Eye className="size-3" />
                            <span className="hidden sm:inline">Will be kept</span>
                            <span className="sm:hidden">Kept</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {settings.stripMetadata ? 'Also removed' : 'Still removed when rebuilding'}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {hiddenItems.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-600 line-through decoration-slate-400"
                >
                  {item}
                </li>
              ))}
            </ul>
            {!settings.stripMetadata && (
              <p className="mt-2 text-xs text-slate-500">
                XMP streams and attachments cannot be preserved because the PDF catalog is rebuilt from scratch.
              </p>
            )}
          </div>
        </div>

        {result && <ResultSummary result={result} onDownloadAgain={onDownloadAgain} target={settings.targetMaxBytes} />}
      </section>

      <aside aria-label="Export settings" className="order-first space-y-4 lg:order-none lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Export settings</h2>

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Quick start</p>
            <div className="flex flex-wrap gap-1.5">
              {WORKFLOW_PRESETS.map((preset) => {
                const path = pathForPreset(preset.id)
                return (
                  <Link
                    key={preset.id}
                    to={path}
                    aria-current={preset.id === activePresetId ? 'page' : undefined}
                    title={preset.description}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                      preset.id === activePresetId
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </Link>
                )
              })}
            </div>
          </div>

          <fieldset className="mt-5">
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <PlainLabel tech="PDF flattening / rasterization">Make blackouts permanent</PlainLabel>
            </legend>
            <div className="space-y-2">
              <FlattenOption
                mode="all"
                current={settings.flattenMode}
                onSelect={(flattenMode) => update({ flattenMode })}
                icon={<ShieldCheck className="size-4" />}
                title="Every page (maximum privacy)"
                description="Turn each page into an image. Blacked-out text cannot be copied or recovered. Best for bank statements."
              />
              <FlattenOption
                mode="redacted-only"
                current={settings.flattenMode}
                onSelect={(flattenMode) => update({ flattenMode })}
                icon={<Layers className="size-4" />}
                title="Only pages with black boxes"
                description="Pages without boxes keep selectable text (good for resumes and job portals)."
              />
            </div>
            {settings.flattenMode === 'redacted-only' && (
              <p className="mt-2 flex gap-1.5 text-xs text-amber-700">
                <AlertTriangle className="mt-px size-3.5 shrink-0" />
                Pages without boxes still have copyable text and links
                {settings.stripMetadata ? '. Who created the file is still removed when that option is on.' : '.'}
              </p>
            )}
          </fieldset>

          <label className="mt-5 flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3 text-sm hover:bg-slate-50 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50/40">
            <input
              type="checkbox"
              className="mt-0.5 size-4 accent-emerald-600"
              checked={settings.stripMetadata}
              onChange={(e) => update({ stripMetadata: e.target.checked })}
            />
            <span>
              <span className="flex items-center gap-1.5 font-medium text-slate-800">
                <EyeOff className="size-3.5 text-emerald-700" />
                <PlainLabel tech="Strip PDF Info dictionary / metadata (Author, Creator, Producer, dates)">
                  Remove who created this file
                </PlainLabel>
              </span>
              <span className="mt-0.5 block text-xs text-slate-500">
                {settings.stripMetadata
                  ? 'Recommended. Clears author, software name, titles, and dates hidden in the PDF.'
                  : 'Off. Keeps author, software name, titles, and dates from the first file in the packet.'}
              </span>
            </span>
          </label>

          <div className="mt-5">
            <div className="mb-2 flex items-baseline justify-between">
              <label htmlFor="compression" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                File size vs clarity
              </label>
              <span className="text-sm font-semibold text-slate-900">{profile.label}</span>
            </div>
            <input
              id="compression"
              type="range"
              min={0}
              max={2}
              step={1}
              value={sliderIndex}
              onChange={(e) => update({ compression: COMPRESSION_ORDER[Number(e.target.value)] })}
              className="w-full accent-emerald-600"
              aria-valuetext={profile.label}
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-500">
              {COMPRESSION_ORDER.map((level) => (
                <span key={level}>{COMPRESSION_PROFILES[level].label}</span>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {profile.hint} · {profile.scale.toFixed(1)}× render, JPEG {Math.round(profile.quality * 100)}%
              {rasterCount === 0 && ' · applies only to flattened pages'}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 p-3 text-sm">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                className="mt-0.5 size-4 accent-emerald-600"
                checked={settings.targetMaxBytes !== null}
                onChange={(e) =>
                  update({
                    targetMaxBytes: e.target.checked
                      ? settings.targetMaxBytes ?? DEFAULT_PORTAL_LIMIT_BYTES
                      : null,
                  })
                }
              />
              <span>
                <span className="font-medium text-slate-800">Stay under a portal upload limit</span>
                <span className="block text-xs text-slate-500">
                  If the file is still too big, LocalScrub tries a smaller quality setting and asks before anything harsh.
                </span>
              </span>
            </label>
            {settings.targetMaxBytes !== null && (
              <div className="mt-3 flex items-center gap-2 pl-6">
                <label htmlFor="portal-limit-mb" className="text-xs font-medium text-slate-600">
                  Max size
                </label>
                <input
                  id="portal-limit-mb"
                  type="number"
                  min={0.1}
                  max={50}
                  step={0.1}
                  value={Number(bytesToMegabytes(settings.targetMaxBytes).toFixed(2))}
                  onChange={(e) => {
                    const mb = Number(e.target.value)
                    if (!Number.isFinite(mb) || mb <= 0) return
                    update({ targetMaxBytes: megabytesToBytes(Math.min(50, mb)) })
                  }}
                  className="w-20 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <span className="text-xs font-medium text-slate-500">MB</span>
              </div>
            )}
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            <Stat label="Pages" value={pages.length} />
            <Stat label="Blackouts" value={boxCount} hint={`${redactedPages} page${redactedPages === 1 ? '' : 's'}`} />
            <Stat label="As images" value={rasterCount} />
          </dl>

          {error && (
            <p role="alert" className="mt-4 flex gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={onExport}
            disabled={exporting || exportingImages || pages.length === 0}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {exporting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Scrubbing locally…
              </>
            ) : (
              <>
                <ScanLine className="size-4 text-emerald-400" />
                Scrub &amp; Download PDF
              </>
            )}
          </button>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onExportImages('png')}
              disabled={exporting || exportingImages || pages.length === 0}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              {exportingImages ? <Loader2 className="size-3.5 animate-spin" /> : <FileImage className="size-3.5" />}
              PNG ZIP
            </button>
            <button
              type="button"
              onClick={() => onExportImages('jpeg')}
              disabled={exporting || exportingImages || pages.length === 0}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              {exportingImages ? <Loader2 className="size-3.5 animate-spin" /> : <FileImage className="size-3.5" />}
              JPEG ZIP
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            Image ZIP exports burn in redactions as high-res pages for portals that reject PDFs.
          </p>

          {(exporting || exportingImages) && progress && (
            <div className="mt-3" aria-live="polite">
              <p className="mb-1.5 text-xs font-semibold text-emerald-800">
                Still on your device · step {Math.min(progress.done + 1, Math.max(1, progress.total))} of{' '}
                {Math.max(1, progress.total)}
              </p>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-slate-500">{progress.label}</p>
            </div>
          )}

          <p className="mt-3 text-center text-xs text-slate-500">
            Runs entirely in this tab. Your files never touch a network.
          </p>
        </div>
      </aside>
    </div>
  )
}

function FlattenOption({
  mode,
  current,
  onSelect,
  icon,
  title,
  description,
}: {
  mode: FlattenMode
  current: FlattenMode
  onSelect: (mode: FlattenMode) => void
  icon: ReactNode
  title: string
  description: string
}) {
  const active = mode === current
  return (
    <label
      className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition ${
        active ? 'border-emerald-500 bg-emerald-50/60 ring-1 ring-emerald-500' : 'border-slate-200 hover:bg-slate-50'
      }`}
    >
      <input
        type="radio"
        name="flatten-mode"
        value={mode}
        checked={active}
        onChange={() => onSelect(mode)}
        className="sr-only"
      />
      <span
        className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg ${
          active ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
        }`}
      >
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        <span className="block text-xs text-slate-500">{description}</span>
      </span>
    </label>
  )
}

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-2 py-2">
      <dd className="text-lg font-semibold text-slate-900">{value}</dd>
      <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</dt>
      {hint && <p className="text-[10px] text-slate-400">{hint}</p>}
    </div>
  )
}

function ResultSummary({
  result,
  onDownloadAgain,
  target,
}: {
  result: ExportResult
  onDownloadAgain: () => void
  target: number | null
}) {
  const delta = result.scrubbedSize - result.originalSize
  const pct = result.originalSize ? Math.round((Math.abs(delta) / result.originalSize) * 100) : 0
  const overTarget = target !== null && result.scrubbedSize > target

  return (
    <div
      className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm ring-1 ring-emerald-100"
      aria-live="polite"
      data-testid="export-result"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="size-5" />
          </span>
          <div>
            <h2 className="font-semibold text-slate-900">
              {result.stripMetadata ? 'Scrubbed and downloaded' : 'Exported and downloaded'}
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              {[
                result.stripMetadata ? 'Who created the file was cleared' : null,
                result.rasterizedPages > 0
                  ? `${result.rasterizedPages} page${result.rasterizedPages === 1 ? '' : 's'} burned in as images`
                  : null,
                target !== null
                  ? overTarget
                    ? `still over the ${formatBytes(target)} limit`
                    : `under the ${formatBytes(target)} portal limit`
                  : null,
              ]
                .filter(Boolean)
                .join(' · ') || `${result.pageCount} page packet ready`}
              .
            </p>
            <p className="mt-1 text-sm font-medium text-emerald-800">
              Done on this device. Safe to close this tab.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDownloadAgain}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download className="size-4" /> Download again
        </button>
      </div>

      {target !== null && (
        <div
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
            overTarget
              ? 'border border-rose-200 bg-rose-50 text-rose-800'
              : 'border border-emerald-200 bg-emerald-50 text-emerald-900'
          }`}
          role="status"
        >
          {overTarget ? (
            <>Will this upload? Likely no — {formatBytes(result.scrubbedSize)} is over {formatBytes(target)}.</>
          ) : (
            <>Will this upload? Yes for a {formatBytes(target)} cap — file is {formatBytes(result.scrubbedSize)}.</>
          )}
        </div>
      )}

      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl bg-slate-50 p-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Before</p>
          <p className="text-xl font-semibold text-slate-900" data-testid="size-before">
            {formatBytes(result.originalSize)}
          </p>
        </div>
        <ArrowRight className="size-5 text-slate-400" />
        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">After</p>
          <p
            className={`text-xl font-semibold ${overTarget ? 'text-rose-700' : 'text-emerald-700'}`}
            data-testid="size-after"
          >
            {formatBytes(result.scrubbedSize)}
          </p>
          <p className="text-xs text-slate-500">
            {delta <= 0
              ? `${pct}% smaller`
              : pct >= 100
                ? `${(result.scrubbedSize / result.originalSize).toFixed(1)}× larger, since text pages are now images`
                : `${pct}% larger, since pages are now images`}
          </p>
        </div>
      </div>

      {result.usedFallback && target !== null && (
        <p className="mt-3 text-xs text-slate-600">
          Re-compressed to {result.qualityStep.label} (JPEG {Math.round(result.qualityStep.quality * 100)}%,{' '}
          {result.qualityStep.scale.toFixed(1)}×) to chase the {formatBytes(target)} limit
          {result.qualityWarningAccepted ? ' after you confirmed the quality warning' : ''}.
        </p>
      )}
      {overTarget && target !== null && (
        <p className="mt-3 flex gap-1.5 text-xs text-amber-700">
          <AlertTriangle className="mt-px size-3.5 shrink-0" />
          Still above {formatBytes(target)} even at {result.qualityStep.label}. Remove pages or raise the
          portal limit.
        </p>
      )}

      <div className="mt-4">
        {result.stripMetadata ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Hidden file details removed ({result.removedFields.length})
            </p>
            {result.removedFields.length ? (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {result.removedFields.map((field) => (
                  <li
                    key={`${field.label}-${field.value}`}
                    className="rounded-md bg-rose-50 px-2 py-1 text-xs text-rose-700 ring-1 ring-rose-200"
                    title={field.value}
                  >
                    <span className="font-semibold">{field.label}:</span>{' '}
                    <span className="line-through">
                      {field.value.length > 32 ? `${field.value.slice(0, 32)}…` : field.value}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-slate-500">The originals had no document info fields.</p>
            )}
            <p className="mt-3 text-xs text-slate-500" title="PDF Info dictionary: Title, Author, Subject, Keywords, Creator empty; Producer = LocalScrub">
              The download no longer lists a personal author or the app that made the original. LocalScrub
              is noted only as the tool that rebuilt the file.
            </p>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Metadata fields kept ({result.keptFields.length})
            </p>
            {result.keptFields.length ? (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {result.keptFields.map((field) => (
                  <li
                    key={`${field.label}-${field.value}`}
                    className="rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-800 ring-1 ring-emerald-200"
                    title={field.value}
                  >
                    <span className="font-semibold">{field.label}:</span>{' '}
                    {field.value.length > 32 ? `${field.value.slice(0, 32)}…` : field.value}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-slate-500">The originals had no document info fields to keep.</p>
            )}
            <p className="mt-3 text-xs text-slate-500">
              Document Info was copied from the first file. XMP streams and attachments were still dropped.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
