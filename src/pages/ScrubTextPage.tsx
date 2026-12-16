import { ClipboardCopy, FileUp, RotateCcw, ShieldCheck } from 'lucide-react'
import { useMemo, useRef, useState, type DragEvent } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import {
  rehydrateText,
  sanitizeText,
  summarizeCounts,
} from '../engine/textSanitizer'
import { takeClipboardHandoff } from '../lib/clipboardHandoff'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

export default function ScrubTextPage() {
  const { t } = useI18n()
  const route = matchToolRoute('/scrub-text')
  const fileRef = useRef<HTMLInputElement>(null)

  const [input, setInput] = useState(() => {
    const handoff = takeClipboardHandoff('text')
    return handoff?.kind === 'text' ? handoff.text : ''
  })
  const [customWords, setCustomWords] = useState('')
  const [lockedMap, setLockedMap] = useState<Record<string, string>>({})
  const [aiReply, setAiReply] = useState('')
  const [copied, setCopied] = useState<'sanitized' | 'restored' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const result = useMemo(() => sanitizeText(input, customWords), [input, customWords])
  const map = Object.keys(result.map).length ? result.map : lockedMap
  const restored = useMemo(() => rehydrateText(aiReply, map), [aiReply, map])
  const summary = summarizeCounts(result.counts)

  const onFiles = async (files: FileList | File[] | null) => {
    const file = files?.[0]
    if (!file) return
    const ok = /\.(txt|log|json|csv|md|tsv)$/i.test(file.name) || file.type.startsWith('text/')
    if (!ok) {
      setError(t.text.badFile)
      return
    }
    setError(null)
    try {
      const text = await file.text()
      setInput(text)
    } catch {
      setError(t.text.badFile)
    }
  }

  const copy = async (value: string, which: 'sanitized' | 'restored') => {
    try {
      if (which === 'sanitized' && Object.keys(result.map).length) {
        setLockedMap(result.map)
      }
      await navigator.clipboard.writeText(value)
      setCopied(which)
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      setError(t.text.copyFailed)
    }
  }

  const resetSession = () => {
    setInput('')
    setCustomWords('')
    setLockedMap({})
    setAiReply('')
    setError(null)
    setCopied(null)
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    void onFiles(e.dataTransfer.files)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={route} />
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <LocaleLink to="/" className="hover:underline">
            LocalScrub
          </LocaleLink>{' '}
          · {t.text.crumb}
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.scrubText.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">{t.routes.scrubText.lead}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="size-3.5" />
            {t.badge.short}
          </span>
          <button
            type="button"
            onClick={resetSession}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="size-4" />
            {t.text.reset}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <FileUp className="size-4" />
            {t.text.openFile}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.log,.json,.csv,.md,.tsv,text/plain,application/json,text/csv"
            className="sr-only"
            onChange={(e) => {
              void onFiles(e.target.files)
              e.target.value = ''
            }}
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </p>
        )}

        <section className="mt-6" aria-labelledby="sanitize-heading">
          <h2 id="sanitize-heading" className="text-lg font-semibold text-slate-900">
            {t.text.step1}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{t.text.step1Lead}</p>

          <label className="mt-4 block text-sm font-medium text-slate-700">
            {t.text.customWords}
            <input
              type="text"
              value={customWords}
              onChange={(e) => setCustomWords(e.target.value)}
              placeholder={t.text.customPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </label>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={`rounded-2xl border bg-white p-3 shadow-sm transition ${
                dragOver ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t.text.inputLabel}
                </span>
                <span className="text-[11px] text-slate-400">{t.text.dropHint}</span>
              </div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={16}
                spellCheck={false}
                placeholder={t.text.inputPlaceholder}
                className="w-full resize-y rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-sm leading-relaxed text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t.text.outputLabel}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                  {summary}
                </span>
              </div>
              <textarea
                value={result.sanitized}
                readOnly
                rows={16}
                spellCheck={false}
                className="w-full resize-y rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-sm leading-relaxed text-slate-900"
              />
              <button
                type="button"
                disabled={!result.sanitized}
                onClick={() => void copy(result.sanitized, 'sanitized')}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
              >
                <ClipboardCopy className="size-4" />
                {copied === 'sanitized' ? t.text.copied : t.text.copySanitized}
              </button>
            </div>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="restore-heading">
          <h2 id="restore-heading" className="text-lg font-semibold text-slate-900">
            {t.text.step2}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{t.text.step2Lead}</p>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.text.aiReplyLabel}
              </span>
              <textarea
                value={aiReply}
                onChange={(e) => setAiReply(e.target.value)}
                rows={10}
                spellCheck={false}
                placeholder={t.text.aiReplyPlaceholder}
                className="mt-2 w-full resize-y rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-sm leading-relaxed text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.text.restoredLabel}
              </span>
              <textarea
                value={restored}
                readOnly
                rows={10}
                spellCheck={false}
                className="mt-2 w-full resize-y rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-sm leading-relaxed text-slate-900"
              />
              <button
                type="button"
                disabled={!aiReply || !Object.keys(map).length}
                onClick={() => void copy(restored, 'restored')}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
              >
                {copied === 'restored' ? t.text.copied : t.text.copyRestored}
              </button>
              {!Object.keys(map).length && (
                <p className="mt-2 text-center text-xs text-slate-500">{t.text.needMap}</p>
              )}
            </div>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-slate-500">{t.text.privacyNote}</p>
        <RelatedLinks tool="text" currentPath="/scrub-text" />
      </main>
      <Footer />
    </div>
  )
}
