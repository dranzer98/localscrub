import {
  ArrowLeft,
  ArrowRight,
  Check,
  EyeOff,
  FilePlus2,
  LayoutGrid,
  RotateCcw,
  SquareDashedMousePointer,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Dropzone } from './components/Dropzone'
import { ExportPanel } from './components/ExportPanel'
import { Header } from './components/Header'
import { PageGrid } from './components/PageGrid'
import { QualityGateDialog } from './components/QualityGateDialog'
import { RedactionCanvas } from './components/RedactionCanvas'
import { SeoContent } from './components/SeoContent'
import { nextRotation, rotateBoxClockwise } from './engine/geometry'
import { createSamplePdf } from './engine/samplePdf'
import { destroyPdf, isPdfFile, loadPdf, PdfLoadError, renderThumbnail } from './engine/pdfLoader'
import { downloadPdf, exportPdf, scrubbedFileName } from './engine/pdfExporter'
import { WORKFLOW_PRESETS, formatBytes } from './engine/settings'
import { matchRoute } from './routes'
import { DocumentMeta } from './seo/DocumentMeta'
import type {
  ExportProgress,
  ExportResult,
  ExportSettings,
  PageItem,
  QualityGateDecision,
  QualityGateRequest,
  RedactionBox,
  SourceFile,
} from './types/pdf'
import { ExportCancelledError } from './types/pdf'

type Step = 'upload' | 'organize' | 'export'

const STEPS: { id: Step; label: string; short: string }[] = [
  { id: 'upload', label: 'Add PDFs', short: 'Add' },
  { id: 'organize', label: 'Arrange & Redact', short: 'Redact' },
  { id: 'export', label: 'Scrub & Export', short: 'Export' },
]

interface ThumbEntry {
  url: string
  rotation: number
}

export default function App() {
  const location = useLocation()
  const route = matchRoute(location.pathname)

  const [step, setStep] = useState<Step>('upload')
  const [files, setFiles] = useState<SourceFile[]>([])
  const [pages, setPages] = useState<PageItem[]>([])
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({})
  const [settings, setSettings] = useState<ExportSettings>(route.settings)
  const [activePresetId, setActivePresetId] = useState<string | null>(route.presetId)
  const [routePath, setRoutePath] = useState(location.pathname)
  const [loading, setLoading] = useState(false)
  const [sampleLoading, setSampleLoading] = useState(false)
  const [loadErrors, setLoadErrors] = useState<string[]>([])
  const [editorIndex, setEditorIndex] = useState<number | null>(null)
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState<ExportProgress | null>(null)
  const [result, setResult] = useState<ExportResult | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)
  const [qualityGate, setQualityGate] = useState<QualityGateRequest | null>(null)
  const qualityGateResolver = useRef<((decision: QualityGateDecision) => void) | null>(null)

  // Sync export settings when the SEO/preset route changes (React "store previous prop" pattern).
  if (location.pathname !== routePath) {
    setRoutePath(location.pathname)
    setActivePresetId(route.presetId)
    setSettings(route.settings)
    setResult(null)
  }

  const thumbRef = useRef(new Map<string, ThumbEntry>())
  const inflight = useRef(new Set<string>())
  const addInputRef = useRef<HTMLInputElement>(null)
  const pagesRef = useRef(pages)
  useLayoutEffect(() => {
    pagesRef.current = pages
  }, [pages])

  // ---------- thumbnails (blob URLs, revoked as soon as they go stale) ----------

  const revokeThumb = useCallback((pageId: string) => {
    const entry = thumbRef.current.get(pageId)
    if (entry) {
      URL.revokeObjectURL(entry.url)
      thumbRef.current.delete(pageId)
    }
  }, [])

  useEffect(() => {
    const live = new Set(pages.map((p) => p.id))
    let removed = false
    for (const id of [...thumbRef.current.keys()]) {
      if (!live.has(id)) {
        revokeThumb(id)
        removed = true
      }
    }
    if (removed) {
      setThumbnails(Object.fromEntries([...thumbRef.current].map(([id, e]) => [id, e.url])))
    }

    const filesById = new Map(files.map((f) => [f.id, f]))
    const thumbKey = (p: PageItem) => `${p.id}:${p.rotation}`
    const pending = pages.filter((p) => {
      const entry = thumbRef.current.get(p.id)
      return (!entry || entry.rotation !== p.rotation) && !inflight.current.has(thumbKey(p))
    })
    for (const page of pending) inflight.current.add(thumbKey(page))

    void (async () => {
      for (const page of pending) {
        const file = filesById.get(page.fileId)
        try {
          if (!file) continue
          const url = await renderThumbnail(file.proxy, page)
          const latest = pagesRef.current.find((p) => p.id === page.id)
          if (!latest || latest.rotation !== page.rotation) {
            URL.revokeObjectURL(url)
            continue
          }
          revokeThumb(page.id)
          thumbRef.current.set(page.id, { url, rotation: page.rotation })
          setThumbnails((prev) => ({ ...prev, [page.id]: url }))
        } catch {
          // The document was destroyed mid-render (file removed); nothing to show.
        } finally {
          inflight.current.delete(thumbKey(page))
        }
      }
    })()
  }, [pages, files, revokeThumb])

  // ---------- guards ----------

  useEffect(() => {
    const block = (e: DragEvent) => e.preventDefault()
    window.addEventListener('dragover', block)
    window.addEventListener('drop', block)
    return () => {
      window.removeEventListener('dragover', block)
      window.removeEventListener('drop', block)
    }
  }, [])

  const hasWork = pages.some((p) => p.redactions.length > 0)
  useEffect(() => {
    if (!hasWork) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasWork])

  // ---------- file lifecycle ----------

  const handleFiles = useCallback(async (incoming: File[]) => {
    const pdfs = incoming.filter(isPdfFile)
    const errors: string[] = incoming
      .filter((f) => !isPdfFile(f))
      .map((f) => `"${f.name}" is not a PDF and was skipped.`)

    setLoading(true)
    setLoadErrors([])
    let added = 0
    for (const file of pdfs) {
      try {
        const { source, pages: newPages } = await loadPdf(file)
        setFiles((prev) => [...prev, source])
        setPages((prev) => [...prev, ...newPages])
        added++
      } catch (error) {
        errors.push(error instanceof PdfLoadError ? error.message : `"${file.name}" could not be opened.`)
      }
    }
    setLoading(false)
    setLoadErrors(errors)
    if (added > 0) {
      setResult(null)
      setStep((s) => (s === 'upload' ? 'organize' : s))
    }
  }, [])

  const removeFile = useCallback(
    (fileId: string) => {
      const target = files.find((f) => f.id === fileId)
      if (target) void destroyPdf(target)
      setFiles((prev) => prev.filter((f) => f.id !== fileId))
      setPages((prev) => prev.filter((p) => p.fileId !== fileId))
      setResult(null)
    },
    [files],
  )

  const startOver = useCallback(() => {
    for (const file of files) void destroyPdf(file)
    for (const id of [...thumbRef.current.keys()]) revokeThumb(id)
    setFiles([])
    setPages([])
    setThumbnails({})
    setResult(null)
    setExportError(null)
    setLoadErrors([])
    setEditorIndex(null)
    setStep('upload')
  }, [files, revokeThumb])

  // ---------- page operations ----------

  const updatePages = useCallback((fn: (prev: PageItem[]) => PageItem[]) => {
    setPages(fn)
    setResult(null)
  }, [])

  const movePage = useCallback(
    (from: number, to: number) =>
      updatePages((prev) => {
        if (to < 0 || to >= prev.length) return prev
        const next = [...prev]
        const [item] = next.splice(from, 1)
        next.splice(to, 0, item)
        return next
      }),
    [updatePages],
  )

  const rotatePage = useCallback(
    (pageId: string) =>
      updatePages((prev) =>
        prev.map((p) =>
          p.id === pageId
            ? { ...p, rotation: nextRotation(p.rotation), redactions: p.redactions.map(rotateBoxClockwise) }
            : p,
        ),
      ),
    [updatePages],
  )

  const deletePage = useCallback(
    (pageId: string) => {
      const page = pages.find((p) => p.id === pageId)
      if (!page) return
      const remaining = pages.filter((p) => p.id !== pageId)
      updatePages(() => remaining)
      // Release the source document once its last page is gone.
      if (!remaining.some((p) => p.fileId === page.fileId)) {
        const file = files.find((f) => f.id === page.fileId)
        if (file) void destroyPdf(file)
        setFiles((prev) => prev.filter((f) => f.id !== page.fileId))
      }
    },
    [pages, files, updatePages],
  )

  const editBoxes = useCallback(
    (pageId: string, fn: (boxes: RedactionBox[]) => RedactionBox[]) =>
      updatePages((prev) => prev.map((p) => (p.id === pageId ? { ...p, redactions: fn(p.redactions) } : p))),
    [updatePages],
  )

  const addBox = useCallback((pageId: string, box: RedactionBox) => editBoxes(pageId, (b) => [...b, box]), [editBoxes])
  const removeBox = useCallback(
    (pageId: string, boxId: string) => editBoxes(pageId, (b) => b.filter((x) => x.id !== boxId)),
    [editBoxes],
  )
  const undoBox = useCallback((pageId: string) => editBoxes(pageId, (b) => b.slice(0, -1)), [editBoxes])
  const clearBoxes = useCallback((pageId: string) => editBoxes(pageId, () => []), [editBoxes])
  const closeEditor = useCallback(() => setEditorIndex(null), [])

  // ---------- settings & export ----------

  const changeSettings = useCallback(
    (next: ExportSettings) => {
      setSettings(next)
      setResult(null)
      const preset = WORKFLOW_PRESETS.find((p) => p.id === activePresetId)
      if (preset && JSON.stringify(preset.settings) !== JSON.stringify(next)) setActivePresetId(null)
    },
    [activePresetId],
  )

  const loadSample = useCallback(async () => {
    setSampleLoading(true)
    setLoadErrors([])
    try {
      const file = await createSamplePdf()
      await handleFiles([file])
    } catch (error) {
      console.error(error)
      setLoadErrors(['The sample PDF could not be created in this browser.'])
    } finally {
      setSampleLoading(false)
    }
  }, [handleFiles])

  const askQualityGate = useCallback((request: QualityGateRequest) => {
    return new Promise<QualityGateDecision>((resolve) => {
      qualityGateResolver.current = resolve
      setQualityGate(request)
    })
  }, [])

  const settleQualityGate = useCallback((decision: QualityGateDecision) => {
    setQualityGate(null)
    qualityGateResolver.current?.(decision)
    qualityGateResolver.current = null
  }, [])

  const runExport = useCallback(async () => {
    setExporting(true)
    setExportError(null)
    setResult(null)
    try {
      const output = await exportPdf({
        pages,
        files,
        settings,
        onProgress: setProgress,
        onQualityGate: askQualityGate,
      })
      const usedIds = new Set(pages.map((p) => p.fileId))
      downloadPdf(
        output.bytes,
        scrubbedFileName(
          files.filter((f) => usedIds.has(f.id)),
          settings.stripMetadata,
        ),
      )
      setResult(output)
    } catch (error) {
      if (error instanceof ExportCancelledError) {
        setExportError(null)
      } else {
        console.error(error)
        setExportError('Export failed. Try a smaller packet or a lower compression setting.')
      }
    } finally {
      setExporting(false)
      setProgress(null)
      setQualityGate(null)
      qualityGateResolver.current = null
    }
  }, [pages, files, settings, askQualityGate])

  const downloadAgain = useCallback(() => {
    if (!result) return
    const usedIds = new Set(pages.map((p) => p.fileId))
    downloadPdf(
      result.bytes,
      scrubbedFileName(
        files.filter((f) => usedIds.has(f.id)),
        result.stripMetadata,
      ),
    )
  }, [result, pages, files])

  // ---------- render ----------

  const totalBoxes = pages.reduce((n, p) => n + p.redactions.length, 0)
  const totalSize = files.reduce((n, f) => n + f.size, 0)
  const canAdvance = pages.length > 0

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <Stepper step={step} canAdvance={canAdvance} onStep={setStep} />

        {loadErrors.length > 0 && (
          <div role="alert" className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <ul className="space-y-0.5">
              {loadErrors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <button type="button" onClick={() => setLoadErrors([])} aria-label="Dismiss" className="text-rose-500 hover:text-rose-800">
              <X className="size-4" />
            </button>
          </div>
        )}

        {step === 'upload' && (
          <>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
              <div>
                <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {route.h1}
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-600">{route.lead}</p>
                <div className="mt-8">
                  <Dropzone
                    onFiles={handleFiles}
                    onSample={loadSample}
                    activePresetId={activePresetId}
                    loading={loading}
                    sampleLoading={sampleLoading}
                  />
                </div>
                {files.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep('organize')}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                  >
                    Continue with {pages.length} loaded page{pages.length === 1 ? '' : 's'}{' '}
                    <ArrowRight className="size-4" />
                  </button>
                )}
              </div>

              <aside className="space-y-3 lg:pt-2">
                <Feature
                  icon={<SquareDashedMousePointer className="size-4" />}
                  title="Destructive redaction"
                  body="Boxes are burned into the page pixels, not layered on top. The text underneath is gone, not hidden."
                />
                <Feature
                  icon={<EyeOff className="size-4" />}
                  title="Metadata wiped"
                  body="Author, software, timestamps, XMP streams, attachments and scripts are dropped from a freshly built PDF."
                />
                <Feature
                  icon={<LayoutGrid className="size-4" />}
                  title="Packet builder"
                  body="Merge several PDFs, reorder, rotate or delete pages, then compress to fit upload limits."
                />
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Verify it yourself</p>
                  <p className="mt-1 text-emerald-800/90">
                    Once this page loads you can switch off Wi-Fi and LocalScrub keeps working, because there is no
                    server to talk to.
                  </p>
                </div>
              </aside>
            </div>
            <SeoContent />
          </>
        )}

        {step === 'organize' && (
          <div>
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Arrange &amp; redact</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Click a page to black out sensitive details. Drag cards or use the arrows to reorder.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={addInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  multiple
                  className="sr-only"
                  tabIndex={-1}
                  onChange={(e) => {
                    const list = Array.from(e.target.files ?? [])
                    e.target.value = ''
                    if (list.length) void handleFiles(list)
                  }}
                />
                <SecondaryButton onClick={() => addInputRef.current?.click()} disabled={loading}>
                  <FilePlus2 className="size-4" /> {loading ? 'Adding…' : 'Add PDFs'}
                </SecondaryButton>
                <SecondaryButton onClick={startOver}>
                  <RotateCcw className="size-4" /> Start over
                </SecondaryButton>
                <button
                  type="button"
                  disabled={!canAdvance}
                  onClick={() => setStep('export')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
                >
                  Continue to export <ArrowRight className="size-4" />
                </button>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-2">
              {files.map((file, i) => (
                <span
                  key={file.id}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-3 pr-1 text-xs text-slate-700"
                >
                  <span className="font-semibold text-slate-500">File {i + 1}</span>
                  <span className="max-w-[16rem] truncate" title={file.name}>
                    {file.name}
                  </span>
                  <span className="text-slate-400">{formatBytes(file.size)}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    aria-label={`Remove ${file.name}`}
                    className="grid size-5 place-items-center rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
              <span className="text-xs text-slate-500">
                {pages.length} page{pages.length === 1 ? '' : 's'} · {totalBoxes} redaction{totalBoxes === 1 ? '' : 's'} ·{' '}
                {formatBytes(totalSize)} in memory
              </span>
            </div>

            <PageGrid
              pages={pages}
              files={files}
              thumbnails={thumbnails}
              onOpen={setEditorIndex}
              onMove={movePage}
              onRotate={rotatePage}
              onDelete={deletePage}
            />
          </div>
        )}

        {step === 'export' && (
          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Scrub &amp; export</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Review what will be removed, pick a flattening mode and compression, then download.
                </p>
              </div>
              <SecondaryButton onClick={() => setStep('organize')}>
                <ArrowLeft className="size-4" /> Back to pages
              </SecondaryButton>
            </div>
            {pages.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                There are no pages to export. Go back and add a PDF.
              </p>
            ) : (
              <ExportPanel
                files={files}
                pages={pages}
                settings={settings}
                activePresetId={activePresetId}
                onSettingsChange={changeSettings}
                onExport={runExport}
                onDownloadAgain={downloadAgain}
                exporting={exporting}
                progress={progress}
                result={result}
                error={exportError}
              />
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>LocalScrub · localscrub.app</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/dranzer98/localscrub/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-500 transition hover:text-slate-900"
              title="MIT License"
            >
              <LawMark className="size-3.5" />
              MIT License
            </a>
            <a
              href="https://github.com/dranzer98/localscrub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 transition hover:text-slate-900"
              aria-label="LocalScrub source code on GitHub"
              title="Source on GitHub"
            >
              <GitHubMark className="size-4" />
            </a>
          </div>
        </div>
      </footer>

      {editorIndex !== null && pages[editorIndex] && (
        <RedactionCanvas
          pages={pages}
          index={editorIndex}
          files={files}
          onIndexChange={setEditorIndex}
          onAddBox={addBox}
          onRemoveBox={removeBox}
          onUndo={undoBox}
          onClear={clearBoxes}
          onClose={closeEditor}
        />
      )}

      {qualityGate && (
        <QualityGateDialog
          request={qualityGate}
          onProceed={() => settleQualityGate('proceed')}
          onCancel={() => settleQualityGate('cancel')}
        />
      )}
    </div>
  )
}

function Stepper({
  step,
  canAdvance,
  onStep,
}: {
  step: Step
  canAdvance: boolean
  onStep: (step: Step) => void
}) {
  const currentIndex = STEPS.findIndex((s) => s.id === step)
  return (
    <nav aria-label="Workflow" className="mb-8">
      <ol className="flex items-center gap-2 sm:gap-3">
        {STEPS.map((s, i) => {
          const done = i < currentIndex
          const active = i === currentIndex
          const enabled = i === 0 || canAdvance
          return (
            <li key={s.id} className="flex flex-1 items-center gap-2 sm:gap-3 last:flex-none">
              <button
                type="button"
                disabled={!enabled}
                onClick={() => onStep(s.id)}
                aria-current={active ? 'step' : undefined}
                className="group flex items-center gap-2 disabled:cursor-not-allowed"
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white ring-4 ring-slate-900/10'
                      : done
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-300 bg-white text-slate-500'
                  }`}
                >
                  {done ? <Check className="size-4" /> : i + 1}
                </span>
                <span
                  className={`whitespace-nowrap text-sm font-medium ${
                    active ? 'text-slate-900' : enabled ? 'text-slate-600 group-hover:text-slate-900' : 'text-slate-400'
                  }`}
                >
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <span className={`h-px flex-1 ${done ? 'bg-emerald-500' : 'bg-slate-200'}`} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

/** Exact Primer `law-16` octicon used next to MIT License on GitHub. */
function LawMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M8.75.75V2h.985c.304 0 .603.08.867.231l1.29.736c.038.022.08.033.124.033h2.234a.75.75 0 0 1 0 1.5h-.427l2.111 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.006.005-.01.01-.045.04c-.21.176-.441.327-.686.45C14.556 10.78 13.88 11 13 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L12.178 4.5h-.162c-.305 0-.604-.079-.868-.231l-1.29-.736a.245.245 0 0 0-.124-.033H8.75V13h2.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5h2.5V3.5h-.984a.245.245 0 0 0-.124.033l-1.289.737c-.265.15-.564.23-.869.23h-.162l2.112 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.016.015-.045.04c-.21.176-.441.327-.686.45C4.556 10.78 3.88 11 3 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L2.178 4.5H1.75a.75.75 0 0 1 0-1.5h2.234a.249.249 0 0 0 .125-.033l1.288-.737c.265-.15.564-.23.869-.23h.984V.75a.75.75 0 0 1 1.5 0Zm2.945 8.477c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L13 6.327Zm-10 0c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L3 6.327Z" />
    </svg>
  )
}

function Feature({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-900 text-emerald-400">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-0.5 text-sm text-slate-500">{body}</p>
      </div>
    </div>
  )
}

function SecondaryButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void
  disabled?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"
    >
      {children}
    </button>
  )
}
