import { ClipboardCopy, Link2, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import { scrubLink, scrubLinksInText } from '../engine/linkScrubber'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

type Mode = 'single' | 'paragraph'

export default function ScrubLinkPage() {
  const { t } = useI18n()
  const route = matchToolRoute('/scrub-link')
  const [mode, setMode] = useState<Mode>('single')
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const single = useMemo(() => (input.trim() ? scrubLink(input.trim()) : null), [input])
  const paragraph = useMemo(() => scrubLinksInText(input), [input])

  const cleanOutput = mode === 'single' ? (single?.clean ?? '') : paragraph.text
  const removed =
    mode === 'single'
      ? (single?.removed ?? [])
      : paragraph.links.flatMap((l) => l.removed)

  const copy = async () => {
    if (!cleanOutput) return
    try {
      await navigator.clipboard.writeText(cleanOutput)
      setCopied(true)
      setError(null)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setError(t.link.copyFailed)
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
          · {t.link.crumb}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.scrubLink.h1}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.routes.scrubLink.lead}</p>

        <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="size-3.5" />
          {t.badge.short} · {t.link.offlineNote}
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t.link.modeLabel}>
          {(
            [
              ['single', t.link.modeSingle],
              ['paragraph', t.link.modeParagraph],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                mode === id
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="mt-5 block">
          <span className="text-sm font-medium text-slate-700">
            {mode === 'single' ? t.link.inputSingle : t.link.inputParagraph}
          </span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={mode === 'single' ? 3 : 10}
            spellCheck={false}
            placeholder={mode === 'single' ? t.link.placeholderSingle : t.link.placeholderParagraph}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm leading-relaxed text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </label>

        {error && (
          <p role="alert" className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </p>
        )}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-semibold text-slate-900">
              <Link2 className="size-4 text-emerald-700" />
              {t.link.cleanHeading}
            </h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
              {t.link.removedCount.replace('{count}', String(removed.length))}
            </span>
          </div>
          <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-50 px-3 py-3 font-mono text-sm text-slate-800">
            {cleanOutput || t.link.empty}
          </pre>
          <button
            type="button"
            disabled={!cleanOutput}
            onClick={() => void copy()}
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
          >
            <ClipboardCopy className="size-4" />
            {copied ? t.link.copied : t.link.copyClean}
          </button>
        </section>

        {removed.length > 0 && (
          <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5" aria-labelledby="removed-heading">
            <h2 id="removed-heading" className="font-semibold text-amber-950">
              {t.link.removedHeading}
            </h2>
            <ul className="mt-3 space-y-2">
              {removed.map((tag, i) => (
                <li
                  key={`${tag.name}-${i}-${tag.value}`}
                  className="rounded-xl border border-amber-100 bg-white px-3 py-2 text-sm text-slate-800"
                >
                  <span className="font-mono font-semibold text-amber-900">{tag.name}</span>
                  <span className="text-slate-500"> — {tag.reason}</span>
                  {tag.value && (
                    <span className="mt-0.5 block truncate font-mono text-xs text-slate-400" title={tag.value}>
                      {tag.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-500">{t.link.privacyNote}</p>
        <RelatedLinks tool="link" currentPath="/scrub-link" />
      </main>
      <Footer />
    </div>
  )
}
