import {
  Download,
  Eraser,
  ImageIcon,
  Loader2,
  ShieldCheck,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { downloadBytes } from '../engine/imageExport'
import { createId } from '../engine/pdfLoader'
import { readExif, stripImageMetadata, type ExifReport } from '../engine/exif'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

interface BlurBox {
  id: string
  x: number
  y: number
  width: number
  height: number
}

interface Point {
  x: number
  y: number
}

const MIN_BOX_PX = 6

export default function ScrubImagePage() {
  const route = matchToolRoute('/scrub-image')
  const inputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef<HTMLImageElement | null>(null)

  const [fileName, setFileName] = useState<string | null>(null)
  const [exif, setExif] = useState<ExifReport | null>(null)
  const [natural, setNatural] = useState({ width: 0, height: 0 })
  const [stage, setStage] = useState({ width: 0, height: 0 })
  const [boxes, setBoxes] = useState<BlurBox[]>([])
  const [start, setStart] = useState<Point | null>(null)
  const [current, setCurrent] = useState<Point | null>(null)
  const [loading, setLoading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png'>('image/jpeg')

  const aspect = natural.width / Math.max(natural.height, 1)
  const cssWidth = Math.max(0, Math.floor(Math.min(stage.width, stage.height * aspect, 960)))
  const cssHeight = Math.floor(cssWidth / Math.max(aspect, 0.01))

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setStage({
        width: entry.contentRect.width,
        height: Math.max(320, entry.contentRect.height),
      })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [fileName])

  const paint = useCallback(() => {
    const canvas = canvasRef.current
    const img = sourceRef.current
    if (!canvas || !img || !natural.width) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.floor(cssWidth * dpr)
    canvas.height = Math.floor(cssHeight * dpr)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, cssWidth, cssHeight)
    ctx.drawImage(img, 0, 0, cssWidth, cssHeight)

    for (const box of boxes) {
      const bx = box.x * cssWidth
      const by = box.y * cssHeight
      const bw = box.width * cssWidth
      const bh = box.height * cssHeight
      if (bw < 1 || bh < 1) continue
      // Strong pixelate blur for faces / plates / labels.
      const sample = document.createElement('canvas')
      const sw = Math.max(2, Math.floor(bw / 12))
      const sh = Math.max(2, Math.floor(bh / 12))
      sample.width = sw
      sample.height = sh
      const sctx = sample.getContext('2d')
      if (!sctx) continue
      sctx.imageSmoothingEnabled = false
      sctx.drawImage(canvas, bx * dpr, by * dpr, bw * dpr, bh * dpr, 0, 0, sw, sh)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(sample, 0, 0, sw, sh, bx, by, bw, bh)
      ctx.imageSmoothingEnabled = true
      sample.width = 0
      sample.height = 0
    }
  }, [boxes, cssWidth, cssHeight, natural.width])

  useEffect(() => {
    paint()
  }, [paint])

  const loadFile = async (file: File) => {
    setLoading(true)
    setError(null)
    setBoxes([])
    try {
      const report = await readExif(file)
      setExif(report)
      const url = URL.createObjectURL(file)
      const img = new Image()
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = () => reject(new Error('Could not decode image'))
        img.src = url
      })
      URL.revokeObjectURL(url)
      sourceRef.current = img
      setNatural({ width: img.naturalWidth, height: img.naturalHeight })
      setFileName(file.name)
      setFormat(file.type === 'image/png' || /\.png$/i.test(file.name) ? 'image/png' : 'image/jpeg')
    } catch (e) {
      console.error(e)
      setError('That image could not be opened in this browser.')
      setFileName(null)
      setExif(null)
      sourceRef.current = null
    } finally {
      setLoading(false)
    }
  }

  const toPoint = (event: ReactPointerEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect || !cssWidth || !cssHeight) return { x: 0, y: 0 }
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / cssWidth)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / cssHeight)),
    }
  }

  const finishDraw = (event: ReactPointerEvent) => {
    if (!start) return
    const end = toPoint(event)
    const box = {
      x: Math.min(start.x, end.x),
      y: Math.min(start.y, end.y),
      width: Math.abs(start.x - end.x),
      height: Math.abs(start.y - end.y),
    }
    setStart(null)
    setCurrent(null)
    if (box.width * cssWidth >= MIN_BOX_PX && box.height * cssHeight >= MIN_BOX_PX) {
      setBoxes((prev) => [...prev, { id: createId('blur'), ...box }])
    }
  }

  const exportImage = async () => {
    if (!sourceRef.current || !fileName) return
    setExporting(true)
    setError(null)
    try {
      // Full-resolution compose: strip EXIF via canvas, then burn blur boxes.
      const stripped = await stripImageMetadata(
        await (async () => {
          // Rebuild a File from the currently loaded image pixels first.
          const c = document.createElement('canvas')
          c.width = sourceRef.current!.naturalWidth
          c.height = sourceRef.current!.naturalHeight
          const ctx = c.getContext('2d')!
          ctx.drawImage(sourceRef.current!, 0, 0)
          const blob = await new Promise<Blob>((res, rej) =>
            c.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), format, 0.95),
          )
          c.width = 0
          c.height = 0
          return new File([blob], fileName, { type: format })
        })(),
        format,
        0.95,
      )

      const out = document.createElement('canvas')
      out.width = stripped.width
      out.height = stripped.height
      const ctx = out.getContext('2d')!
      const base = await createImageBitmap(stripped.blob)
      ctx.drawImage(base, 0, 0)
      base.close()

      for (const box of boxes) {
        const bx = Math.floor(box.x * out.width)
        const by = Math.floor(box.y * out.height)
        const bw = Math.ceil(box.width * out.width)
        const bh = Math.ceil(box.height * out.height)
        const sw = Math.max(2, Math.floor(bw / 14))
        const sh = Math.max(2, Math.floor(bh / 14))
        const sample = document.createElement('canvas')
        sample.width = sw
        sample.height = sh
        const sctx = sample.getContext('2d')!
        sctx.imageSmoothingEnabled = false
        sctx.drawImage(out, bx, by, bw, bh, 0, 0, sw, sh)
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(sample, 0, 0, sw, sh, bx, by, bw, bh)
        sample.width = 0
        sample.height = 0
      }

      const blob = await new Promise<Blob>((res, rej) =>
        out.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), format, 0.92),
      )
      out.width = 0
      out.height = 0
      const bytes = new Uint8Array(await blob.arrayBuffer())
      const stem = fileName.replace(/\.[^.]+$/, '') || 'image'
      const ext = format === 'image/png' ? 'png' : 'jpg'
      downloadBytes(bytes, `${stem}-scrubbed.${ext}`, format)
    } catch (e) {
      console.error(e)
      setError('Export failed. Try a smaller image or a different format.')
    } finally {
      setExporting(false)
    }
  }

  const draft = start && current
    ? {
        x: Math.min(start.x, current.x),
        y: Math.min(start.y, current.y),
        width: Math.abs(start.x - current.x),
        height: Math.abs(start.y - current.y),
      }
    : null

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Link to="/" className="hover:underline">
            LocalScrub
          </Link>{' '}
          · Image studio
        </p>
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {route.h1}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">{route.lead}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            {!fileName ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center transition hover:border-slate-400 hover:bg-slate-50/60"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-slate-900 text-emerald-400">
                  {loading ? <Loader2 className="size-6 animate-spin" /> : <Upload className="size-6" />}
                </span>
                <span className="text-lg font-semibold text-slate-900">
                  Drop a photo or click to browse
                </span>
                <span className="text-sm text-slate-500">JPG, PNG, or WebP · stays in this tab</span>
              </button>
            ) : (
              <div
                ref={stageRef}
                className="relative min-h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900/95 p-3"
              >
                <div className="relative mx-auto" style={{ width: cssWidth, height: cssHeight }}>
                  <canvas
                    ref={canvasRef}
                    className="block touch-none rounded-sm bg-white"
                    style={{ width: cssWidth, height: cssHeight }}
                    onPointerDown={(e) => {
                      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
                      setStart(toPoint(e))
                      setCurrent(toPoint(e))
                    }}
                    onPointerMove={(e) => {
                      if (start) setCurrent(toPoint(e))
                    }}
                    onPointerUp={finishDraw}
                    onPointerCancel={() => {
                      setStart(null)
                      setCurrent(null)
                    }}
                  />
                  {draft && (
                    <div
                      className="pointer-events-none absolute border-2 border-dashed border-amber-300 bg-amber-300/20"
                      style={{
                        left: `${draft.x * 100}%`,
                        top: `${draft.y * 100}%`,
                        width: `${draft.width * 100}%`,
                        height: `${draft.height * 100}%`,
                      }}
                    />
                  )}
                </div>
              </div>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0]
                e.target.value = ''
                if (f) void loadFile(f)
              }}
              onDrop={(e) => e.preventDefault()}
            />
            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </p>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-900">Metadata found</h2>
                  <p className="text-sm text-slate-500">
                    Export re-encodes the image so GPS, camera serials, and timestamps are gone.
                  </p>
                </div>
              </div>
              {exif ? (
                <dl className="mt-4 space-y-2 text-sm">
                  <MetaRow label="Camera" value={[exif.make, exif.model].filter(Boolean).join(' ') || 'Not set'} />
                  <MetaRow label="Taken" value={exif.dateTime ?? 'Not set'} />
                  <MetaRow label="Software" value={exif.software ?? 'Not set'} />
                  <MetaRow
                    label="GPS"
                    value={
                      exif.gps
                        ? `${exif.gps.lat.toFixed(5)}, ${exif.gps.lon.toFixed(5)}`
                        : 'None detected'
                    }
                    danger={Boolean(exif.gps)}
                  />
                  {exif.extras.map((row) => (
                    <MetaRow key={row.label} label={row.label} value={row.value} danger />
                  ))}
                  {!exif.hasExif && (
                    <p className="text-xs text-slate-500">No classic EXIF block found. Export still strips any residual tags.</p>
                  )}
                </dl>
              ) : (
                <p className="mt-4 text-sm text-slate-500">Open a photo to inspect embedded tags.</p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                <ImageIcon className="size-4 text-slate-500" /> Blur studio
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Drag boxes over faces, license plates, or shipping labels. Areas are pixelated on export.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ToolBtn onClick={() => setBoxes((b) => b.slice(0, -1))} disabled={!boxes.length} label="Undo">
                  <Undo2 className="size-4" /> Undo
                </ToolBtn>
                <ToolBtn onClick={() => setBoxes([])} disabled={!boxes.length} label="Clear">
                  <Eraser className="size-4" /> Clear
                </ToolBtn>
                <ToolBtn
                  onClick={() => {
                    setFileName(null)
                    setExif(null)
                    setBoxes([])
                    sourceRef.current = null
                    inputRef.current?.click()
                  }}
                  label="Replace"
                >
                  <Trash2 className="size-4" /> Replace
                </ToolBtn>
              </div>
              <fieldset className="mt-4">
                <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Export format
                </legend>
                <div className="mt-2 flex gap-2">
                  {(
                    [
                      ['image/jpeg', 'JPEG'],
                      ['image/png', 'PNG'],
                    ] as const
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium ${
                        format === value
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        className="sr-only"
                        checked={format === value}
                        onChange={() => setFormat(value)}
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button
                type="button"
                disabled={!fileName || exporting}
                onClick={() => void exportImage()}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
              >
                {exporting ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                {exporting ? 'Scrubbing…' : 'Download scrubbed image'}
              </button>
              <p className="mt-2 text-center text-xs text-slate-500">
                {boxes.length} blur region{boxes.length === 1 ? '' : 's'} · 0 bytes uploaded
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function MetaRow({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="flex justify-between gap-3 border-b border-slate-100 py-1.5 last:border-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className={`truncate text-right font-medium ${danger ? 'text-amber-700' : 'text-slate-800'}`} title={value}>
        {value}
      </dd>
    </div>
  )
}

function ToolBtn({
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
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
    >
      {children}
    </button>
  )
}
