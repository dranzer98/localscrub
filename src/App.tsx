import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eraser,
  EyeOff,
  FilePlus2,
  LayoutGrid,
  RotateCcw,
  ScanSearch,
  SquareDashedMousePointer,
  Undo2,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuditReportPanel } from './components/AuditReportPanel'
import { Dropzone } from './components/Dropzone'
import { ExportPanel } from './components/ExportPanel'
import { FirstVisitTip } from './components/FirstVisitTip'
import { Footer } from './components/Footer'
import { GuidedLeasePanel } from './components/GuidedLeasePanel'
import { Header } from './components/Header'
import { PageGrid } from './components/PageGrid'
import { QualityGateDialog } from './components/QualityGateDialog'
import { RedactionCanvas } from './components/RedactionCanvas'
import { RelatedLinks } from './components/RelatedLinks'
import { auditPdfFiles, type FileAuditReport } from './engine/pdfAudit'
import { PDF_STEPS } from './content/siteCopy'
import { nextRotation, rotateBoxClockwise } from './engine/geometry'
import {
  downloadBytes,
  exportPagesAsImageZip,
  imageZipFileName,
  type ImageExportFormat,
} from './engine/imageExport'
import { imageFileToPdf, isImageFile, isSupportedImport } from './engine/imageImport'
import { createId, destroyPdf, isPdfFile, loadPdf, PdfLoadError, renderThumbnail } from './engine/pdfLoader'
import { downloadPdf, exportPdf, scrubbedFileName } from './engine/pdfExporter'
import { countPii, scanPagesForPii, summarizePii } from './engine/piiScanner'
import { createSamplePdf } from './engine/samplePdf'
import { DEFAULT_PORTAL_LIMIT_BYTES, WORKFLOW_PRESETS, formatBytes } from './engine/settings'
import { dismissTip } from './lib/firstVisitTip'
import { SITE_ORIGIN, matchPdfRoute } from './routes'
import { DocumentMeta } from './seo/DocumentMeta'
import { JsonLd } from './seo/JsonLd'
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
  { id: 'upload', label: 'Add files', short: 'Add' },
  { id: 'organize', label: 'Arrange & Redact', short: 'Redact' },
  { id: 'export', label: 'Scrub & Export', short: 'Export' },
]

interface ThumbEntry {
  url: string
  rotation: number
}

export default function App() {
  const location = useLocation()
  const route = matchPdfRoute(location.pathname)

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
  const [auditReports, setAuditReports] = useState<FileAuditReport[]>([])
  const [auditLoading, setAuditLoading] = useState(false)
  const [editorIndex, setEditorIndex] = useState<number | null>(null)
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState<ExportProgress | null>(null)
  const [result, setResult] = useState<ExportResult | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)
  const [qualityGate, setQualityGate] = useState<QualityGateRequest | null>(null)
  const qualityGateResolver = useRef<((decision: QualityGateDecision) => void) | null>(null)
  const [exportingImages, setExportingImages] = useState(false)
  const [piiScanningAll, setPiiScanningAll] = useState(false)
  const [piiBanner, setPiiBanner] = useState<string | null>(null)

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
    const errors: string[] = incoming
      .filter((f) => !isSupportedImport(f))
      .map((f) => `"${f.name}" is not a PDF or supported image and was skipped.`)

    setLoading(true)
    setLoadErrors([])
    const opened: SourceFile[] = []
    let added = 0
    for (const raw of incoming.filter(isSupportedImport)) {
      try {
        const file = isImageFile(raw) && !isPdfFile(raw) ? await imageFileToPdf(raw) : raw
        const { source, pages: newPages } = await loadPdf(file)
        opened.push(source)
        setFiles((prev) => [...prev, source])
        setPages((prev) => [...prev, ...newPages])
        added++
      } catch (error) {
        errors.push(
          error instanceof PdfLoadError
            ? error.message
            : `"${raw.name}" could not be opened.`,
        )
      }
    }
    setLoading(false)
    setLoadErrors(errors)
    if (added > 0) {
      setResult(null)
      setStep((s) => (s === 'upload' ? 'organize' : s))
      setAuditLoading(true)
      try {
        const fresh = await auditPdfFiles(opened)
        setAuditReports((prev) => {
          const kept = prev.filter((r) => !fresh.some((f) => f.fileId === r.fileId))
          return [...kept, ...fresh]
        })
      } catch (error) {
        console.error(error)
      } finally {
        setAuditLoading(false)
      }
    }
  }, [])

  const removeFile = useCallback(
    (fileId: string) => {
      const target = files.find((f) => f.id === fileId)
      if (target) void destroyPdf(target)
      setFiles((prev) => prev.filter((f) => f.id !== fileId))
      setPages((prev) => prev.filter((p) => p.fileId !== fileId))
      setAuditReports((prev) => prev.filter((r) => r.fileId !== fileId))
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
    setAuditReports([])
    setAuditLoading(false)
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
  const addBoxes = useCallback(
    (pageId: string, boxes: RedactionBox[]) => editBoxes(pageId, (b) => [...b, ...boxes]),
    [editBoxes],
  )
  const removeBox = useCallback(
    (pageId: string, boxId: string) => editBoxes(pageId, (b) => b.filter((x) => x.id !== boxId)),
    [editBoxes],
  )

  const detectPiiAll = useCallback(async () => {
    if (pages.length === 0 || piiScanningAll) return
    setPiiScanningAll(true)
    setPiiBanner(null)
    try {
      const map = await scanPagesForPii(pages, files)
      const total = countPii(map)
      if (total === 0) {
        setPiiBanner('No SSN, credit card, email, or phone patterns found in the text layer.')
        return
      }
      updatePages((prev) =>
        prev.map((page) => {
          const hits = map.get(page.id)
          if (!hits?.length) return page
          const boxes = hits.map((hit) => ({ ...hit.box, id: createId('box') }))
          return { ...page, redactions: [...page.redactions, ...boxes] }
        }),
      )
      setPiiBanner(`Redacted ${total} detected item${total === 1 ? '' : 's'} (${summarizePii(map)}). Review pages before export.`)
    } catch (error) {
      console.error(error)
      setPiiBanner('PII scan failed. Open a page and try Detect PII there instead.')
    } finally {
      setPiiScanningAll(false)
    }
  }, [pages, files, piiScanningAll, updatePages])
  const undoBox = useCallback((pageId: string) => editBoxes(pageId, (b) => b.slice(0, -1)), [editBoxes])
  const clearBoxes = useCallback((pageId: string) => editBoxes(pageId, () => []), [editBoxes])
  const clearAllBoxes = useCallback(() => {
    updatePages((prev) => prev.map((p) => (p.redactions.length ? { ...p, redactions: [] } : p)))
  }, [updatePages])
  const undoLastAnywhere = useCallback(() => {
    updatePages((prev) => {
      for (let i = prev.length - 1; i >= 0; i--) {
        if (prev[i].redactions.length > 0) {
          const next = [...prev]
          next[i] = { ...next[i], redactions: next[i].redactions.slice(0, -1) }
          return next
        }
      }
      return prev
    })
  }, [updatePages])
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
      dismissTip('pdf')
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

  const runImageZip = useCallback(
    async (format: ImageExportFormat) => {
      setExportingImages(true)
      setExportError(null)
      try {
        const bytes = await exportPagesAsImageZip({
          pages,
          files,
          format,
          onProgress: setProgress,
        })
        downloadBytes(bytes, imageZipFileName(pages.length, format), 'application/zip')
      } catch (error) {
        console.error(error)
        setExportError('Image ZIP export failed. Try fewer pages or PNG instead of JPEG.')
      } finally {
        setExportingImages(false)
        setProgress(null)
      }
    },
    [pages, files],
  )

  // ---------- render ----------

  const totalBoxes = pages.reduce((n, p) => n + p.redactions.length, 0)
  const totalSize = files.reduce((n, f) => n + f.size, 0)
  const canAdvance = pages.length > 0

  const showLeaseGuide = activePresetId === 'loan-packet' || location.pathname.includes('apartment')

  const howToLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Scrub a PDF offline with LocalScrub',
      description: route.description,
      totalTime: 'PT5M',
      tool: { '@type': 'HowToTool', name: 'Web browser' },
      step: PDF_STEPS.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.title,
        text: s.body,
        url: `${SITE_ORIGIN}${route.path}`,
      })),
    }),
    [route.description, route.path],
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <JsonLd id="pdf-howto" data={howToLd} />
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
            <FirstVisitTip tipId="pdf" steps={PDF_STEPS} heading="Three steps to a clean PDF" />
            {showLeaseGuide && (
              <GuidedLeasePanel
                status={{
                  hasFiles: files.length > 0,
                  hasRedactions: totalBoxes > 0,
                  hasSizeLimit: settings.targetMaxBytes !== null,
                  hasDownloaded: result !== null,
                }}
                detecting={piiScanningAll}
                onGoUpload={() => {
                  /* already on upload */
                }}
                onDetectPii={() => {
                  setStep('organize')
                  void detectPiiAll()
                }}
                onEnableSizeLimit={() => {
                  changeSettings({ ...settings, targetMaxBytes: DEFAULT_PORTAL_LIMIT_BYTES })
                  setStep('export')
                }}
                onGoExport={() => setStep(files.length ? 'export' : 'upload')}
              />
            )}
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
                  title="Blackouts that stick"
                  body="Boxes are burned into the page, not layered on top. The text underneath is gone, not just covered."
                />
                <Feature
                  icon={<EyeOff className="size-4" />}
                  title="Who-created-this removed"
                  body="Author, software name, and dates are cleared from a freshly built PDF. Nothing is uploaded to do it."
                />
                <Feature
                  icon={<LayoutGrid className="size-4" />}
                  title="Build a packet"
                  body="Merge PDFs and phone photos, auto-find account numbers and SSNs, then download a scrubbed PDF or image ZIP."
                />
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Questions?</p>
                  <p className="mt-1 text-emerald-800/90">
                    See the{' '}
                    <Link to="/faq" className="font-semibold underline-offset-2 hover:underline">
                      FAQ
                    </Link>{' '}
                    for redaction, compression, and image-to-PDF details, or open{' '}
                    <Link to="/scrub-image" className="font-semibold underline-offset-2 hover:underline">
                      Images
                    </Link>{' '}
                    /{' '}
                    <Link to="/compress-video" className="font-semibold underline-offset-2 hover:underline">
                      Video
                    </Link>
                    .
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}

        {step === 'organize' && (
          <div>
            {showLeaseGuide && (
              <GuidedLeasePanel
                status={{
                  hasFiles: files.length > 0,
                  hasRedactions: totalBoxes > 0,
                  hasSizeLimit: settings.targetMaxBytes !== null,
                  hasDownloaded: result !== null,
                }}
                detecting={piiScanningAll}
                onGoUpload={() => setStep('upload')}
                onDetectPii={() => void detectPiiAll()}
                onEnableSizeLimit={() => {
                  changeSettings({ ...settings, targetMaxBytes: DEFAULT_PORTAL_LIMIT_BYTES })
                  setStep('export')
                }}
                onGoExport={() => setStep('export')}
              />
            )}
            <AuditReportPanel reports={auditReports} loading={auditLoading} />

            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Arrange &amp; redact</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Tap a page to black out sensitive details. Drag cards or use the arrows to reorder.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={addInputRef}
                  type="file"
                  accept="application/pdf,.pdf,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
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
                  <FilePlus2 className="size-4" /> {loading ? 'Adding…' : 'Add files'}
                </SecondaryButton>
                <SecondaryButton onClick={() => void detectPiiAll()} disabled={piiScanningAll || pages.length === 0}>
                  <ScanSearch className="size-4" /> {piiScanningAll ? 'Scanning…' : 'Black out detected PII'}
                </SecondaryButton>
                <SecondaryButton onClick={undoLastAnywhere} disabled={totalBoxes === 0}>
                  <Undo2 className="size-4" /> Undo last box
                </SecondaryButton>
                <SecondaryButton onClick={clearAllBoxes} disabled={totalBoxes === 0}>
                  <Eraser className="size-4" /> Clear all blackouts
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

            {piiBanner && (
              <div
                role="status"
                className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                <p>{piiBanner}</p>
                <button
                  type="button"
                  onClick={() => setPiiBanner(null)}
                  aria-label="Dismiss"
                  className="text-amber-500 hover:text-amber-800"
                >
                  <X className="size-4" />
                </button>
              </div>
            )}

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
            {showLeaseGuide && (
              <GuidedLeasePanel
                status={{
                  hasFiles: files.length > 0,
                  hasRedactions: totalBoxes > 0,
                  hasSizeLimit: settings.targetMaxBytes !== null,
                  hasDownloaded: result !== null,
                }}
                detecting={piiScanningAll}
                onGoUpload={() => setStep('upload')}
                onDetectPii={() => {
                  setStep('organize')
                  void detectPiiAll()
                }}
                onEnableSizeLimit={() =>
                  changeSettings({ ...settings, targetMaxBytes: DEFAULT_PORTAL_LIMIT_BYTES })
                }
                onGoExport={() => {
                  /* already here */
                }}
              />
            )}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Scrub &amp; export</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Review what will be removed, choose how permanent blackouts are, then download.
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
                onExportImages={(format) => void runImageZip(format)}
                exporting={exporting}
                exportingImages={exportingImages}
                progress={progress}
                result={result}
                error={exportError}
              />
            )}
          </div>
        )}

        <RelatedLinks tool="pdf" currentPath={location.pathname} />
      </main>

      <Footer />

      {editorIndex !== null && pages[editorIndex] && (
        <RedactionCanvas
          pages={pages}
          index={editorIndex}
          files={files}
          onIndexChange={setEditorIndex}
          onAddBox={addBox}
          onAddBoxes={addBoxes}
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
