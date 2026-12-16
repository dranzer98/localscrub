import { Download, Loader2, Mic, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import { downloadBytes } from '../engine/imageExport'
import { scrubAudioFile } from '../engine/ffmpegLoader'
import { formatBytes } from '../engine/settings'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

export default function ScrubAudioPage() {
  const { t } = useI18n()
  const route = matchToolRoute('/scrub-audio')
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [trimSilence, setTrimSilence] = useState(true)
  const [normalize, setNormalize] = useState(true)
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState<{ ratio: number; label: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ bytes: Uint8Array; fileName: string; mime: string } | null>(
    null,
  )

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
    setError(null)
    setResult(null)
    setProgress({ ratio: 0, label: t.audio.loadingEngine })
    try {
      const output = await scrubAudioFile({
        file,
        trimSilence,
        normalize,
        onProgress: (ratio, label) => setProgress({ ratio, label }),
      })
      setResult(output)
      downloadBytes(output.bytes, output.fileName, output.mime)
    } catch (e) {
      console.error(e)
      setError(t.audio.failed)
    } finally {
      setRunning(false)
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
          · {t.audio.crumb}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.scrubAudio.h1}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.routes.scrubAudio.lead}</p>

        <div className="mt-6 space-y-5">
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
              {file ? <Mic className="size-6" /> : <Upload className="size-6" />}
            </span>
            <span className="text-lg font-semibold text-slate-900">
              {file ? file.name : t.audio.drop}
            </span>
            <span className="text-sm text-slate-500">
              {file ? `${formatBytes(file.size)} · ${t.audio.staysLocal}` : t.audio.formats}
            </span>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="audio/*,.m4a,.mp3,.wav,.ogg,.aac,.flac"
            className="sr-only"
            onChange={(e) => {
              onPick(e.target.files?.[0])
              e.target.value = ''
            }}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">{t.audio.options}</h2>
            <div className="mt-3 space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={trimSilence}
                  onChange={(e) => setTrimSilence(e.target.checked)}
                  className="size-4 rounded border-slate-300"
                />
                {t.audio.trimSilence}
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={normalize}
                  onChange={(e) => setNormalize(e.target.checked)}
                  className="size-4 rounded border-slate-300"
                />
                {t.audio.normalize}
              </label>
            </div>
            <p className="mt-3 text-xs text-slate-500">{t.audio.metaNote}</p>

            <button
              type="button"
              disabled={!file || running}
              onClick={() => void run()}
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
            >
              {running ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
              {running ? progress?.label ?? t.audio.working : t.audio.scrubDownload}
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
                  {t.export.stillOnDevice} · {progress.label}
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
                <p className="font-semibold">{t.audio.done}</p>
                <p className="mt-1">
                  {file ? formatBytes(file.size) : '?'} → {formatBytes(result.bytes.byteLength)} ·{' '}
                  <button
                    type="button"
                    className="font-medium underline-offset-2 hover:underline"
                    onClick={() => downloadBytes(result.bytes, result.fileName, result.mime)}
                  >
                    {t.audio.downloadAgain}
                  </button>
                </p>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-slate-500">{t.audio.engineNote}</p>
          <RelatedLinks tool="audio" currentPath="/scrub-audio" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
