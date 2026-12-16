import { Download, Film, Loader2, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { FirstVisitTip } from '../components/FirstVisitTip'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { dismissTip } from '../lib/firstVisitTip'
import { compressVideoFile } from '../engine/ffmpegLoader'
import { downloadBytes } from '../engine/imageExport'
import { formatBytes } from '../engine/settings'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

const PRESETS = [
  { id: 'discord', label: 'Discord (10 MB)', bytes: 10 * 1024 * 1024 },
  { id: 'email', label: 'Email (25 MB)', bytes: 25 * 1024 * 1024 },
  { id: 'slack', label: 'Slack free (1 GB soft)', bytes: 80 * 1024 * 1024 },
] as const

export default function CompressVideoPage() {
  const { t } = useI18n()
  const route = matchToolRoute('/compress-video')
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]['id']>('discord')
  const [customMb, setCustomMb] = useState('10')
  const [useCustom, setUseCustom] = useState(false)
  const [loadingCore, setLoadingCore] = useState(false)
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState<{ ratio: number; label: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ bytes: Uint8Array; fileName: string; mime: string } | null>(
    null,
  )

  const targetBytes = useCustom
    ? Math.max(0.5, Number(customMb) || 10) * 1024 * 1024
    : (PRESETS.find((p) => p.id === presetId)?.bytes ?? 10 * 1024 * 1024)

  const onPick = (f: File | undefined) => {
    if (!f) return
    setFile(f)
    setResult(null)
    setError(null)
    setProgress(null)
  }

  const run = async () => {
    if (!file) return
    setRunning(true)
    setLoadingCore(true)
    setError(null)
    setResult(null)
    setProgress({ ratio: 0, label: 'Downloading FFmpeg engine (~31 MB, first visit)…' })
    try {
      const output = await compressVideoFile({
        file,
        targetBytes,
        onProgress: (ratio, label) => {
          setLoadingCore(false)
          setProgress({ ratio, label })
        },
      })
      setResult(output)
      downloadBytes(output.bytes, output.fileName, output.mime)
      dismissTip('video')
    } catch (e) {
      console.error(e)
      setError(
        'Compression failed. Check your network (the encoder downloads once from jsDelivr), try a shorter clip, or use Chrome/Edge/Firefox.',
      )
    } finally {
      setRunning(false)
      setLoadingCore(false)
      setProgress(null)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <LocaleLink to="/" className="hover:underline">
            LocalScrub
          </LocaleLink>{' '}
          · {t.video.crumb}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.compressVideo.h1}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.routes.compressVideo.lead}</p>

        <div className="mt-6">
          <FirstVisitTip tipId="video" steps={t.tips.video} heading={t.tips.videoHeading} />
        </div>

        <div className="mt-2 space-y-5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              onPick(e.dataTransfer.files?.[0])
            }}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-14 text-center transition hover:border-slate-400 hover:bg-slate-50/60"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-slate-900 text-emerald-400">
              {file ? <Film className="size-6" /> : <Upload className="size-6" />}
            </span>
            <span className="text-lg font-semibold text-slate-900">
              {file ? file.name : t.video.drop}
            </span>
            <span className="text-sm text-slate-500">
              {file
                ? `${formatBytes(file.size)} · MP4 / MOV / WebM stay on this device`
                : 'MP4, MOV, WebM, MKV · FFmpeg loads only on this page'}
            </span>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="video/*,.mp4,.mov,.webm,.mkv,.m4v"
            className="sr-only"
            onChange={(e) => {
              onPick(e.target.files?.[0])
              e.target.value = ''
            }}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">Size target</h2>
            <p className="mt-1 text-sm text-slate-500">
              LocalScrub picks resolution and CRF from your target. Results vary by content; re-run with a
              tighter cap if needed.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRESETS.map((preset) => {
                const active = !useCustom && presetId === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setUseCustom(false)
                      setPresetId(preset.id)
                    }}
                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => setUseCustom(true)}
                className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                  useCustom
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Custom
              </button>
            </div>
            {useCustom && (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-700">
                Cap
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={customMb}
                  onChange={(e) => setCustomMb(e.target.value)}
                  className="w-24 rounded-lg border border-slate-200 px-2 py-1.5"
                />
                MB
              </label>
            )}

            <button
              type="button"
              disabled={!file || running}
              onClick={() => void run()}
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
            >
              {running ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
              {running
                ? loadingCore
                  ? 'Loading FFmpeg…'
                  : progress?.label ?? 'Compressing…'
                : `${t.video.compress} · ${formatBytes(targetBytes)}`}
            </button>

            {progress && (
              <div className="mt-3">
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${Math.round(progress.ratio * 100)}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs font-semibold text-emerald-800">
                  Still on your device · {progress.label}
                </p>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </p>
            )}

            {result && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-900">
                <p className="font-semibold">Compressed and downloaded</p>
                <p className="mt-1">
                  {file ? formatBytes(file.size) : '?'} → {formatBytes(result.bytes.byteLength)} · safe to close
                  this tab ·{' '}
                  <button
                    type="button"
                    className="font-medium underline-offset-2 hover:underline"
                    onClick={() => downloadBytes(result.bytes, result.fileName, result.mime)}
                  >
                    Download again
                  </button>
                </p>
                <p
                  className={`mt-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                    result.bytes.byteLength <= targetBytes
                      ? 'bg-emerald-100 text-emerald-950'
                      : 'bg-rose-100 text-rose-900'
                  }`}
                >
                  {result.bytes.byteLength <= targetBytes
                    ? `Will this upload? Yes for a ${formatBytes(targetBytes)} cap.`
                    : `Will this upload? Likely no — still over ${formatBytes(targetBytes)}.`}
                </p>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-slate-500">
            The encoder (~31 MB) downloads from jsDelivr the first time you compress on this page. Your video
            stays in this tab and is never uploaded.
          </p>

          <RelatedLinks tool="video" currentPath="/compress-video" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
