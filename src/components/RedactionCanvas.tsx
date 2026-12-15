import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  Loader2,
  MousePointerSquareDashed,
  ScanSearch,
  ShieldAlert,
  Undo2,
  X,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from 'react'
import { clamp01, displaySize } from '../engine/geometry'
import { createId } from '../engine/pdfLoader'
import { scanPageForPii, type PiiMatch } from '../engine/piiScanner'
import { releaseCanvas, renderPreview } from '../engine/redactionRenderer'
import type { PageItem, RedactionBox, SourceFile } from '../types/pdf'

interface RedactionCanvasProps {
  pages: PageItem[]
  index: number
  files: SourceFile[]
  onIndexChange: (index: number) => void
  onAddBox: (pageId: string, box: RedactionBox) => void
  onAddBoxes: (pageId: string, boxes: RedactionBox[]) => void
  onRemoveBox: (pageId: string, boxId: string) => void
  onUndo: (pageId: string) => void
  onClear: (pageId: string) => void
  onClose: () => void
}

interface Point {
  x: number
  y: number
}

/** Boxes smaller than this many CSS pixels are treated as accidental clicks. */
const MIN_BOX_PX = 4

export function RedactionCanvas({
  pages,
  index,
  files,
  onIndexChange,
  onAddBox,
  onAddBoxes,
  onRemoveBox,
  onUndo,
  onClear,
  onClose,
}: RedactionCanvasProps) {
  const page = pages[index]
  const file = files.find((f) => f.id === page?.fileId)

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const [stage, setStage] = useState({ width: 0, height: 0 })
  const [rendering, setRendering] = useState(true)
  const [renderError, setRenderError] = useState<string | null>(null)
  const [start, setStart] = useState<Point | null>(null)
  const [current, setCurrent] = useState<Point | null>(null)
  const [piiHits, setPiiHits] = useState<PiiMatch[]>([])
  const [piiScanning, setPiiScanning] = useState(false)
  const [piiMessage, setPiiMessage] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const pinchRef = useRef<{ distance: number; zoom: number } | null>(null)
  const piiPageRef = useRef<string | null>(null)

  const size = page ? displaySize(page) : { width: 1, height: 1 }
  const aspect = size.width / size.height
  const cssWidth = Math.max(
    0,
    Math.floor(Math.min(stage.width, stage.height * aspect)),
  )
  const cssHeight = Math.floor(cssWidth / aspect)

  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setStage({ width: Math.floor(width), height: Math.floor(height) })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Render into a scratch canvas and blit when finished, so navigation never
  // runs two pdf.js renders on the visible canvas at once.
  // Redaction edits create a new page object; only geometry changes should
  // trigger a re-render of the bitmap.
  const pageRef = useRef(page)
  useLayoutEffect(() => {
    pageRef.current = page
  }, [page])
  const renderKey = page ? `${page.id}:${page.rotation}` : ''

  useEffect(() => {
    const page = pageRef.current
    if (!page || !file || cssWidth < 10) return
    let cancelled = false
    let task: { cancel: () => void } | null = null
    const scratch = document.createElement('canvas')
    setRendering(true)
    setRenderError(null)

    renderPreview(file.proxy, page, scratch, cssWidth)
      .then(({ task: renderTask }) => {
        if (cancelled) {
          renderTask.cancel()
          return
        }
        task = renderTask
        return renderTask.promise.then(() => {
          const visible = canvasRef.current
          if (cancelled || !visible) return
          visible.width = scratch.width
          visible.height = scratch.height
          visible.getContext('2d')?.drawImage(scratch, 0, 0)
          setRendering(false)
        })
      })
      .catch((error: unknown) => {
        if (cancelled || (error as { name?: string })?.name === 'RenderingCancelledException') return
        setRenderError('This page could not be rendered.')
        setRendering(false)
      })
      .finally(() => releaseCanvas(scratch))

    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [file, renderKey, cssWidth])

  const goTo = useCallback(
    (next: number) => {
      if (next >= 0 && next < pages.length) {
        setStart(null)
        setCurrent(null)
        onIndexChange(next)
      }
    },
    [pages.length, onIndexChange],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!page) return
      const mod = event.ctrlKey || event.metaKey
      if (mod && event.key.toLowerCase() === 'z') {
        event.preventDefault()
        onUndo(page.id)
      } else if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        goTo(index - 1)
      } else if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault()
        goTo(index + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, index, goTo, onUndo, onClose])

  // Clear stale PII highlights when the user changes pages.
  useEffect(() => {
    if (!page || piiPageRef.current === page.id) return
    setPiiHits([])
    setPiiMessage(null)
    piiPageRef.current = page.id
    setZoom(1)
  }, [page])

  const runPiiScan = useCallback(async () => {
    if (!page || !file || piiScanning) return
    setPiiScanning(true)
    setPiiMessage(null)
    try {
      const hits = await scanPageForPii(file, page)
      setPiiHits(hits)
      piiPageRef.current = page.id
      setPiiMessage(
        hits.length
          ? `Found ${hits.length} possible match${hits.length === 1 ? '' : 'es'}. Review the amber boxes, then redact.`
          : 'No SSN, card, email, or phone patterns found on this page.',
      )
    } catch (error) {
      console.error(error)
      setPiiMessage('PII scan failed for this page.')
      setPiiHits([])
    } finally {
      setPiiScanning(false)
    }
  }, [page, file, piiScanning])

  const redactAllPii = useCallback(() => {
    if (!page || piiHits.length === 0) return
    onAddBoxes(
      page.id,
      piiHits.map((hit) => ({ ...hit.box, id: createId('box') })),
    )
    setPiiHits([])
    setPiiMessage(`Added ${piiHits.length} redaction box${piiHits.length === 1 ? '' : 'es'}.`)
  }, [page, piiHits, onAddBoxes])

  const toPoint = (event: PointerEvent<HTMLDivElement>): Point => {
    const rect = overlayRef.current!.getBoundingClientRect()
    return {
      x: clamp01((event.clientX - rect.left) / rect.width),
      y: clamp01((event.clientY - rect.top) / rect.height),
    }
  }

  const touchDistance = (touches: ReactTouchEvent['touches']) => {
    if (touches.length < 2) return 0
    const a = touches.item(0)
    const b = touches.item(1)
    if (!a || !b) return 0
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || rendering) return
    if (event.pointerType === 'touch' && (event as unknown as { isPrimary: boolean }).isPrimary === false) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = toPoint(event)
    setStart(point)
    setCurrent(point)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (start) setCurrent(toPoint(event))
  }

  const finishDraw = (event: PointerEvent<HTMLDivElement>) => {
    if (!start || !page) return
    const end = toPoint(event)
    const box = normalizeBox(start, end)
    setStart(null)
    setCurrent(null)
    // Slightly larger accidental-click threshold on touch.
    const minPx = event.pointerType === 'touch' ? 10 : MIN_BOX_PX
    if (box.width * cssWidth >= minPx && box.height * cssHeight >= minPx) {
      onAddBox(page.id, { id: createId('box'), ...box })
    }
  }

  const onTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2) {
      event.preventDefault()
      setStart(null)
      setCurrent(null)
      pinchRef.current = { distance: touchDistance(event.touches), zoom }
    }
  }

  const onTouchMove = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2 && pinchRef.current) {
      event.preventDefault()
      const next = touchDistance(event.touches)
      if (pinchRef.current.distance > 0) {
        const ratio = next / pinchRef.current.distance
        setZoom(Math.min(3, Math.max(1, pinchRef.current.zoom * ratio)))
      }
    }
  }

  const onTouchEnd = () => {
    pinchRef.current = null
  }

  if (!page) return null
  const draft = start && current ? normalizeBox(start, current) : null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Redaction workspace, page ${index + 1} of ${pages.length}`}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white outline-none backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5 sm:px-5">
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            Redact page {index + 1} <span className="font-normal text-slate-400">of {pages.length}</span>
          </p>
          <p className="truncate text-xs text-slate-400">
            {file?.name} · original page {page.sourceIndex + 1}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <ToolbarButton
            onClick={() => void runPiiScan()}
            disabled={piiScanning || rendering}
            label="Scan this page for SSN, cards, emails, and phones"
          >
            {piiScanning ? <Loader2 className="size-4 animate-spin" /> : <ScanSearch className="size-4" />}
            <span className="hidden sm:inline">{piiScanning ? 'Scanning…' : 'Detect PII'}</span>
          </ToolbarButton>
          {piiHits.length > 0 && (
            <button
              type="button"
              onClick={redactAllPii}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-amber-400 px-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              <ShieldAlert className="size-4" />
              Redact all ({piiHits.length})
            </button>
          )}
          <ToolbarButton
            onClick={() => onUndo(page.id)}
            disabled={page.redactions.length === 0}
            label="Undo last box (Ctrl+Z)"
          >
            <Undo2 className="size-4" />
            <span className="hidden sm:inline">Undo</span>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => onClear(page.id)}
            disabled={page.redactions.length === 0}
            label="Remove every box on this page"
          >
            <Eraser className="size-4" />
            <span className="hidden sm:inline">Clear page</span>
          </ToolbarButton>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Done
          </button>
        </div>
      </div>
      {piiMessage && (
        <p className="border-b border-white/10 bg-white/5 px-3 py-2 text-xs text-amber-100 sm:px-5" role="status">
          {piiMessage}
        </p>
      )}

      <p className="border-b border-white/10 bg-white/5 px-3 py-2 text-center text-xs text-emerald-100 sm:hidden">
        Tap, then drag to draw a black box · Pinch to zoom ({zoom.toFixed(1)}×)
      </p>

      <div ref={stageRef} className="relative min-h-0 flex-1 overflow-auto m-3 sm:m-6">
        <div
          className="absolute left-1/2 top-1/2 origin-center shadow-2xl shadow-black/50"
          style={{
            width: cssWidth,
            height: cssHeight,
            transform: `translate(-50%, -50%) scale(${zoom})`,
          }}
        >
          <canvas
            ref={canvasRef}
            className="block size-full rounded-sm bg-white"
            style={{ width: cssWidth, height: cssHeight }}
          />
          <div
            ref={overlayRef}
            className={`absolute inset-0 select-none touch-none ${rendering ? 'cursor-wait' : 'cursor-crosshair'}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDraw}
            onPointerCancel={() => {
              setStart(null)
              setCurrent(null)
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            data-testid="redaction-overlay"
          >
            {piiHits.map((hit) => (
              <div
                key={hit.id}
                className="pointer-events-none absolute bg-amber-400/35 ring-2 ring-amber-300"
                style={boxStyle(hit.box)}
                title={`${hit.label}: ${hit.text}`}
              >
                <span className="absolute -top-5 left-0 rounded bg-amber-300 px-1 text-[10px] font-bold uppercase tracking-wide text-slate-900">
                  {hit.label}
                </span>
              </div>
            ))}
            {page.redactions.map((box, i) => (
              <div
                key={box.id}
                className="group absolute bg-black ring-2 ring-emerald-400/80"
                style={boxStyle(box)}
              >
                <button
                  type="button"
                  aria-label={`Remove redaction ${i + 1}`}
                  title="Remove this box"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemoveBox(page.id, box.id)
                  }}
                  className="absolute -right-3 -top-3 grid size-8 place-items-center rounded-full bg-white text-slate-900 shadow-md ring-1 ring-slate-300 transition hover:bg-rose-500 hover:text-white sm:size-6"
                >
                  <X className="size-4 sm:size-3" strokeWidth={3} />
                </button>
              </div>
            ))}
            {draft && (
              <div
                className="pointer-events-none absolute border-2 border-dashed border-emerald-400 bg-black/70"
                style={boxStyle(draft)}
              />
            )}
          </div>
          {rendering && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center bg-white/60">
              <Loader2 className="size-7 animate-spin text-slate-500" />
            </div>
          )}
          {renderError && (
            <div className="absolute inset-0 grid place-items-center bg-white p-6 text-center text-sm text-rose-600">
              {renderError}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/10 px-3 py-2.5 sm:px-5">
        <ToolbarButton onClick={() => goTo(index - 1)} disabled={index === 0} label="Previous page (←)">
          <ChevronLeft className="size-4" />
          <span>Previous<span className="hidden sm:inline"> Page</span></span>
        </ToolbarButton>
        <div className="flex flex-col items-center gap-1">
          <p className="hidden items-center gap-1.5 text-center text-xs text-slate-400 md:flex">
            <MousePointerSquareDashed className="size-3.5" />
            Drag to black out · <Kbd>Ctrl</Kbd>+<Kbd>Z</Kbd> undo · <Kbd>←</Kbd> <Kbd>→</Kbd> pages · <Kbd>Esc</Kbd>{' '}
            close
          </p>
          <p className="text-xs text-slate-400 md:hidden">
            {page.redactions.length} box{page.redactions.length === 1 ? '' : 'es'} · pinch to zoom
          </p>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="text-[11px] font-medium text-emerald-300 hover:text-emerald-200"
            >
              Reset zoom
            </button>
          )}
        </div>
        <ToolbarButton onClick={() => goTo(index + 1)} disabled={index === pages.length - 1} label="Next page (→)">
          <span>Next<span className="hidden sm:inline"> Page</span></span>
          <ChevronRight className="size-4" />
        </ToolbarButton>
      </div>
    </div>
  )
}

function normalizeBox(a: Point, b: Point) {
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    width: Math.abs(a.x - b.x),
    height: Math.abs(a.y - b.y),
  }
}

function boxStyle(box: { x: number; y: number; width: number; height: number }) {
  return {
    left: `${box.x * 100}%`,
    top: `${box.y * 100}%`,
    width: `${box.width * 100}%`,
    height: `${box.height * 100}%`,
  }
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-white/20 bg-white/10 px-1 py-px font-mono text-[10px] text-slate-200">
      {children}
    </kbd>
  )
}

function ToolbarButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  disabled?: boolean
  label: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-sm font-medium text-white transition hover:bg-white/15 disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  )
}
