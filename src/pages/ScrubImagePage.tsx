import {
  ClipboardCopy,
  Crop,
  Download,
  Eraser,
  ImageIcon,
  Loader2,
  Lock,
  ScanSearch,
  ShieldCheck,
  Trash2,
  Undo2,
  Unlock,
  Upload,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { FirstVisitTip } from '../components/FirstVisitTip'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { dismissTip } from '../lib/firstVisitTip'
import { downloadBytes } from '../engine/imageExport'
import { scanImageForSecrets } from '../engine/imageSecretScan'
import { createId } from '../engine/pdfLoader'
import { readExif, type ExifReport } from '../engine/exif'
import { takeClipboardHandoff } from '../lib/clipboardHandoff'
import {
  FULL_CROP,
  PHOTO_PRESETS,
  SIZE_TARGET_PRESETS,
  constrainCropToAspect,
  coverCropForAspect,
  cropPixelSize,
  exportScrubbedPhoto,
  type NormRect,
} from '../engine/photoResize'
import { formatBytes } from '../engine/settings'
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

type ToolMode = 'blur' | 'crop'

const MIN_BOX_PX = 6

export default function ScrubImagePage() {
  const { t } = useI18n()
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
  const [crop, setCrop] = useState<NormRect>(FULL_CROP)
  const [tool, setTool] = useState<ToolMode>('blur')
  const [presetId, setPresetId] = useState('original')
  const [customW, setCustomW] = useState('600')
  const [customH, setCustomH] = useState('600')
  const [customDpi, setCustomDpi] = useState('300')
  const [aspectLocked, setAspectLocked] = useState(false)
  const [lockAspect, setLockAspect] = useState(1)
  const [sizeTargetId, setSizeTargetId] = useState<(typeof SIZE_TARGET_PRESETS)[number]['id']>('off')
  const [customMaxKb, setCustomMaxKb] = useState('')
  const [start, setStart] = useState<Point | null>(null)
  const [current, setCurrent] = useState<Point | null>(null)
  const [loading, setLoading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [copying, setCopying] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png'>('image/jpeg')
  const [lastExportNote, setLastExportNote] = useState<string | null>(null)
  const [copiedNote, setCopiedNote] = useState<string | null>(null)

  const preset = PHOTO_PRESETS.find((p) => p.id === presetId) ?? PHOTO_PRESETS[0]
  const isCustom = presetId === 'custom'

  const outSize = useMemo(() => {
    if (presetId === 'original') return cropPixelSize(crop, natural.width || 1, natural.height || 1)
    if (isCustom) {
      return {
        width: Math.max(1, Math.round(Number(customW) || 1)),
        height: Math.max(1, Math.round(Number(customH) || 1)),
      }
    }
    return {
      width: preset.width ?? cropPixelSize(crop, natural.width || 1, natural.height || 1).width,
      height: preset.height ?? cropPixelSize(crop, natural.width || 1, natural.height || 1).height,
    }
  }, [presetId, isCustom, customW, customH, preset, crop, natural.width, natural.height])

  const dpi = useMemo(() => {
    if (isCustom) {
      const n = Number(customDpi)
      return Number.isFinite(n) && n > 0 ? Math.round(n) : null
    }
    return preset.dpi
  }, [isCustom, customDpi, preset.dpi])

  const maxBytes = useMemo(() => {
    if (customMaxKb.trim()) {
      const n = Number(customMaxKb)
      return Number.isFinite(n) && n > 0 ? Math.round(n * 1024) : null
    }
    return SIZE_TARGET_PRESETS.find((p) => p.id === sizeTargetId)?.bytes ?? null
  }, [customMaxKb, sizeTargetId])

  const activeAspect = aspectLocked ? lockAspect : preset.aspect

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

  const applyPreset = (id: string) => {
    const next = PHOTO_PRESETS.find((p) => p.id === id) ?? PHOTO_PRESETS[0]
    setPresetId(id)
    setLastExportNote(null)
    if (next.aspect && natural.width && natural.height) {
      setCrop(coverCropForAspect(natural.width, natural.height, next.aspect))
      setAspectLocked(true)
      setLockAspect(next.aspect)
    } else if (id === 'original') {
      setCrop(FULL_CROP)
      setAspectLocked(false)
    } else if (id === 'custom') {
      setAspectLocked(false)
    }
    if (next.width && next.height) {
      setCustomW(String(next.width))
      setCustomH(String(next.height))
    }
    if (next.dpi) setCustomDpi(String(next.dpi))
  }

  const loadFile = async (file: File) => {
    setLoading(true)
    setError(null)
    setBoxes([])
    setLastExportNote(null)
    setCopiedNote(null)
    setScanProgress(null)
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
      const size = { width: img.naturalWidth, height: img.naturalHeight }
      setNatural(size)
      setFileName(file.name)
      setFormat(file.type === 'image/png' || /\.png$/i.test(file.name) ? 'image/png' : 'image/jpeg')
      const currentPreset = PHOTO_PRESETS.find((p) => p.id === presetId) ?? PHOTO_PRESETS[0]
      if (currentPreset.aspect) {
        setCrop(coverCropForAspect(size.width, size.height, currentPreset.aspect))
        setAspectLocked(true)
        setLockAspect(currentPreset.aspect)
      } else {
        setCrop(FULL_CROP)
      }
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

  const loadFileRef = useRef(loadFile)

  useEffect(() => {
    loadFileRef.current = loadFile
  })

  useEffect(() => {
    const handoff = takeClipboardHandoff('image')
    if (handoff?.kind === 'image') {
      void loadFileRef.current(handoff.file)
    }

    const onPaste = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      const items = event.clipboardData?.items
      if (!items) return
      for (const item of items) {
        if (!item.type.startsWith('image/')) continue
        const blob = item.getAsFile()
        if (!blob) continue
        event.preventDefault()
        const file = new File([blob], blob.name || `clipboard-${Date.now()}.png`, {
          type: blob.type || 'image/png',
        })
        void loadFileRef.current(file)
        return
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [])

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
    let box: NormRect = {
      x: Math.min(start.x, end.x),
      y: Math.min(start.y, end.y),
      width: Math.abs(start.x - end.x),
      height: Math.abs(start.y - end.y),
    }
    setStart(null)
    setCurrent(null)
    if (box.width * cssWidth < MIN_BOX_PX || box.height * cssHeight < MIN_BOX_PX) return

    if (tool === 'crop') {
      if (activeAspect && natural.width && natural.height) {
        box = constrainCropToAspect(box, natural.width, natural.height, activeAspect)
      }
      setCrop(box)
      setLastExportNote(null)
      return
    }

    setBoxes((prev) => [...prev, { id: createId('blur'), ...box }])
  }

  const exportImage = async () => {
    if (!sourceRef.current || !fileName || !natural.width) return
    setExporting(true)
    setError(null)
    setLastExportNote(null)
    try {
      const result = await exportScrubbedPhoto({
        source: sourceRef.current,
        sourceWidth: natural.width,
        sourceHeight: natural.height,
        crop,
        outWidth: outSize.width,
        outHeight: outSize.height,
        blurs: boxes,
        format,
        dpi,
        maxBytes: format === 'image/jpeg' ? maxBytes : null,
      })
      const stem = fileName.replace(/\.[^.]+$/, '') || 'image'
      const ext = format === 'image/png' ? 'png' : 'jpg'
      downloadBytes(new Uint8Array(await result.blob.arrayBuffer()), `${stem}-scrubbed.${ext}`, format)

      const bits = [
        `${result.width}×${result.height}px`,
        dpi ? `${dpi} DPI` : null,
        formatBytes(result.blob.size),
        format === 'image/jpeg' ? `JPEG q${Math.round(result.quality * 100)}` : 'PNG',
      ].filter(Boolean)
      if (result.metSizeTarget === false && maxBytes) {
        bits.push(`still above ${formatBytes(maxBytes)}`)
      } else if (result.metSizeTarget === true && maxBytes) {
        bits.push(`under ${formatBytes(maxBytes)}`)
      }
      setLastExportNote(
        `${bits.join(' · ')} · location tags removed · safe to close this tab`,
      )
      dismissTip('image')
    } catch (e) {
      console.error(e)
      setError('Export failed. Try a smaller output size or JPEG instead of PNG.')
    } finally {
      setExporting(false)
    }
  }

  const buildScrubbedBlob = async () => {
    if (!sourceRef.current || !fileName || !natural.width) return null
    return exportScrubbedPhoto({
      source: sourceRef.current,
      sourceWidth: natural.width,
      sourceHeight: natural.height,
      crop,
      outWidth: outSize.width,
      outHeight: outSize.height,
      blurs: boxes,
      format,
      dpi,
      maxBytes: format === 'image/jpeg' ? maxBytes : null,
    })
  }

  const copyCleanImage = async () => {
    if (!sourceRef.current || !fileName) return
    setCopying(true)
    setError(null)
    setCopiedNote(null)
    try {
      const result = await buildScrubbedBlob()
      if (!result) return
      // Clipboard image write is widely supported as PNG.
      let blob = result.blob
      if (blob.type !== 'image/png') {
        const bitmap = await createImageBitmap(blob)
        const canvas = document.createElement('canvas')
        canvas.width = bitmap.width
        canvas.height = bitmap.height
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('canvas')
        ctx.drawImage(bitmap, 0, 0)
        blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('png'))), 'image/png')
        })
        bitmap.close()
        canvas.width = 0
        canvas.height = 0
      }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      setCopiedNote(t.image.copied)
      dismissTip('image')
    } catch (e) {
      console.error(e)
      setError(t.image.copyFailed)
    } finally {
      setCopying(false)
    }
  }

  const autoScanSecrets = async () => {
    if (!sourceRef.current || !natural.width) return
    setScanning(true)
    setError(null)
    setScanProgress(t.image.scanning)
    try {
      const detected = await scanImageForSecrets(sourceRef.current, (_ratio, label) => {
        setScanProgress(label)
      })
      if (!detected.length) {
        setScanProgress(t.image.scanEmpty)
        return
      }
      setBoxes((prev) => [
        ...prev,
        ...detected.map((d) => ({
          id: createId('blur'),
          x: d.x,
          y: d.y,
          width: d.width,
          height: d.height,
        })),
      ])
      setTool('blur')
      setScanProgress(t.image.scanFound.replace('{count}', String(detected.length)))
    } catch (e) {
      console.error(e)
      setError(t.image.scanFailed)
      setScanProgress(null)
    } finally {
      setScanning(false)
    }
  }

  const draft = start && current
    ? (() => {
        let box: NormRect = {
          x: Math.min(start.x, current.x),
          y: Math.min(start.y, current.y),
          width: Math.abs(start.x - current.x),
          height: Math.abs(start.y - current.y),
        }
        if (tool === 'crop' && activeAspect && natural.width && natural.height) {
          box = constrainCropToAspect(box, natural.width, natural.height, activeAspect)
        }
        return box
      })()
    : null

  const cropPx = cropPixelSize(crop, natural.width || 1, natural.height || 1)

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <LocaleLink to="/" className="hover:underline">
            LocalScrub
          </LocaleLink>{' '}
          · {t.image.crumb}
        </p>
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.scrubImage.h1}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">{t.routes.scrubImage.lead}</p>

        <div className="mt-6">
          <FirstVisitTip tipId="image" steps={t.tips.image} heading={t.tips.imageHeading} />
        </div>

        <div className="mt-2 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="space-y-4">
            {!fileName ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const f = e.dataTransfer.files?.[0]
                  if (f) void loadFile(f)
                }}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center transition hover:border-slate-400 hover:bg-slate-50/60"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-slate-900 text-emerald-400">
                  {loading ? <Loader2 className="size-6 animate-spin" /> : <Upload className="size-6" />}
                </span>
                <span className="text-lg font-semibold text-slate-900">{t.image.openPhoto}</span>
                <span className="text-sm text-slate-500">{t.image.dropHint}</span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {t.image.pasteHint}
                </span>
              </button>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  <ModeBtn active={tool === 'blur'} onClick={() => setTool('blur')} label="Blur tool">
                    <ImageIcon className="size-4" /> Blur
                  </ModeBtn>
                  <ModeBtn active={tool === 'crop'} onClick={() => setTool('crop')} label="Crop tool">
                    <Crop className="size-4" /> Crop
                  </ModeBtn>
                  <span className="self-center text-xs text-slate-500">
                    {tool === 'blur' ? 'Drag to pixelate private details' : 'Drag to set the export crop'}
                  </span>
                </div>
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
                    {/* Dim outside crop */}
                    <div className="pointer-events-none absolute inset-0">
                      <div
                        className="absolute bg-slate-950/55"
                        style={{ left: 0, top: 0, width: '100%', height: `${crop.y * 100}%` }}
                      />
                      <div
                        className="absolute bg-slate-950/55"
                        style={{
                          left: 0,
                          top: `${(crop.y + crop.height) * 100}%`,
                          width: '100%',
                          height: `${(1 - crop.y - crop.height) * 100}%`,
                        }}
                      />
                      <div
                        className="absolute bg-slate-950/55"
                        style={{
                          left: 0,
                          top: `${crop.y * 100}%`,
                          width: `${crop.x * 100}%`,
                          height: `${crop.height * 100}%`,
                        }}
                      />
                      <div
                        className="absolute bg-slate-950/55"
                        style={{
                          left: `${(crop.x + crop.width) * 100}%`,
                          top: `${crop.y * 100}%`,
                          width: `${(1 - crop.x - crop.width) * 100}%`,
                          height: `${crop.height * 100}%`,
                        }}
                      />
                      <div
                        className="absolute border-2 border-emerald-400"
                        style={{
                          left: `${crop.x * 100}%`,
                          top: `${crop.y * 100}%`,
                          width: `${crop.width * 100}%`,
                          height: `${crop.height * 100}%`,
                        }}
                      />
                    </div>
                    {draft && (
                      <div
                        className={`pointer-events-none absolute border-2 border-dashed ${
                          tool === 'crop' ? 'border-emerald-300 bg-emerald-300/15' : 'border-amber-300 bg-amber-300/20'
                        }`}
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
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <div className="flex flex-wrap gap-2">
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
                        setCrop(FULL_CROP)
                        sourceRef.current = null
                        inputRef.current?.click()
                      }}
                      label="Replace"
                    >
                      <Trash2 className="size-4" /> Replace
                    </ToolBtn>
                  </div>
                  <p className="text-xs text-slate-500">
                    Source {natural.width}×{natural.height}px · Crop {cropPx.width}×{cropPx.height}px → Export{' '}
                    {outSize.width}×{outSize.height}px
                    {dpi ? ` @ ${dpi} DPI` : ''}
                  </p>
                </div>
              </>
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
            />
            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </p>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-900">Metadata found</h2>
                  <p className="text-sm text-slate-500">
                    Download re-encodes the photo so GPS, camera serials, and timestamps are gone.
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
                </dl>
              ) : (
                <p className="mt-4 text-sm text-slate-500">Open a photo to inspect embedded tags.</p>
              )}
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                <Crop className="size-4 text-slate-500" /> Size &amp; crop
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Presets match common pixel sizes and DPI. Always confirm the official photo guide before
                submitting government forms.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PHOTO_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p.id)}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                      presetId === p.id
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {preset.hint && <p className="mt-2 text-xs text-slate-500">{preset.hint}</p>}

              {(isCustom || presetId === 'original') && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <label className="text-xs text-slate-600">
                    Width
                    <input
                      type="number"
                      min={1}
                      value={isCustom ? customW : String(outSize.width)}
                      disabled={!isCustom}
                      onChange={(e) => {
                        const w = e.target.value
                        setCustomW(w)
                        if (aspectLocked && lockAspect > 0) {
                          const nw = Number(w)
                          if (Number.isFinite(nw) && nw > 0) {
                            setCustomH(String(Math.round(nw / lockAspect)))
                          }
                        }
                      }}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm disabled:bg-slate-50"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    Height
                    <input
                      type="number"
                      min={1}
                      value={isCustom ? customH : String(outSize.height)}
                      disabled={!isCustom}
                      onChange={(e) => {
                        const h = e.target.value
                        setCustomH(h)
                        if (aspectLocked && lockAspect > 0) {
                          const nh = Number(h)
                          if (Number.isFinite(nh) && nh > 0) {
                            setCustomW(String(Math.round(nh * lockAspect)))
                          }
                        }
                      }}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm disabled:bg-slate-50"
                    />
                  </label>
                  <label className="text-xs text-slate-600">
                    DPI
                    <input
                      type="number"
                      min={72}
                      value={customDpi}
                      disabled={!isCustom}
                      onChange={(e) => setCustomDpi(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm disabled:bg-slate-50"
                    />
                  </label>
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                <ToolBtn
                  onClick={() => {
                    if (aspectLocked) {
                      setAspectLocked(false)
                    } else {
                      const a = outSize.width / Math.max(outSize.height, 1)
                      setLockAspect(a)
                      setAspectLocked(true)
                      if (natural.width) setCrop(coverCropForAspect(natural.width, natural.height, a))
                    }
                  }}
                  label="Toggle aspect lock"
                >
                  {aspectLocked ? <Lock className="size-4" /> : <Unlock className="size-4" />}
                  {aspectLocked ? 'Aspect locked' : 'Lock aspect'}
                </ToolBtn>
                <ToolBtn
                  onClick={() => {
                    if (activeAspect && natural.width) {
                      setCrop(coverCropForAspect(natural.width, natural.height, activeAspect))
                    } else {
                      setCrop(FULL_CROP)
                    }
                  }}
                  label="Reset crop"
                >
                  <Crop className="size-4" /> Reset crop
                </ToolBtn>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                <ImageIcon className="size-4 text-slate-500" /> Blur &amp; export
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Drag blur boxes over faces, plates, or labels. Export burns them into the cropped output.
              </p>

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

              <fieldset className="mt-4">
                <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Soft file-size target {format === 'image/png' ? '(JPEG only)' : ''}
                </legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SIZE_TARGET_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      disabled={format === 'image/png'}
                      onClick={() => {
                        setSizeTargetId(p.id)
                        setCustomMaxKb('')
                      }}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium disabled:opacity-40 ${
                        sizeTargetId === p.id && !customMaxKb
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <label className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                  Custom KB
                  <input
                    type="number"
                    min={20}
                    disabled={format === 'image/png'}
                    value={customMaxKb}
                    onChange={(e) => setCustomMaxKb(e.target.value)}
                    className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-sm disabled:bg-slate-50"
                  />
                </label>
              </fieldset>

              <button
                type="button"
                disabled={!fileName || scanning}
                onClick={() => void autoScanSecrets()}
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-50"
              >
                {scanning ? <Loader2 className="size-4 animate-spin" /> : <ScanSearch className="size-4" />}
                {scanning ? t.image.scanning : t.image.autoScan}
              </button>
              {scanProgress && (
                <p className="mt-2 text-center text-xs font-medium text-emerald-800">{scanProgress}</p>
              )}

              <button
                type="button"
                disabled={!fileName || exporting}
                onClick={() => void exportImage()}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
              >
                {exporting ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                {exporting ? t.image.scrubbing : t.image.download}
              </button>
              <button
                type="button"
                disabled={!fileName || copying || exporting}
                onClick={() => void copyCleanImage()}
                className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
              >
                {copying ? <Loader2 className="size-4 animate-spin" /> : <ClipboardCopy className="size-4" />}
                {copying ? t.image.copying : t.image.copyClipboard}
              </button>
              <p className="mt-2 text-center text-xs text-slate-500">
                {boxes.length} blur region{boxes.length === 1 ? '' : 's'} · 0 bytes uploaded
              </p>
              {copiedNote && (
                <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs text-emerald-900">
                  {copiedNote}
                </p>
              )}
              {lastExportNote && (
                <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs text-emerald-900">
                  {lastExportNote}
                </p>
              )}
              {exporting && (
                <p className="mt-2 text-center text-xs font-semibold text-emerald-800">
                  Still on your device · scrubbing photo…
                </p>
              )}
            </div>
          </aside>
        </div>

        <RelatedLinks tool="image" currentPath="/scrub-image" />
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

function ModeBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean
  onClick: () => void
  label: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition ${
        active
          ? 'border-slate-900 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
      }`}
    >
      {children}
    </button>
  )
}
