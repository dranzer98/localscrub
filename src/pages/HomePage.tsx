import {
  ArrowRight,
  ClipboardPaste,
  FileText,
  ImageIcon,
  Link2,
  Mic,
  QrCode,
  ShieldCheck,
  TextCursorInput,
  Video,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { stashClipboardHandoff } from '../lib/clipboardHandoff'
import { DocumentMeta, localizeRoute } from '../seo/DocumentMeta'
import { HOME_ROUTE } from '../routes'

const ICONS = [ImageIcon, TextCursorInput, Link2, FileText, Mic, Video, QrCode] as const

export default function HomePage() {
  const { t, localize } = useI18n()
  const navigate = useNavigate()
  const route = localizeRoute(HOME_ROUTE, t)
  const teaserFaqs = t.faqs.slice(0, 3)
  const [textOffer, setTextOffer] = useState<string | null>(null)

  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }

      const items = event.clipboardData?.items
      if (!items?.length) return

      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile()
          if (!blob) continue
          event.preventDefault()
          const file = new File([blob], blob.name || `clipboard-${Date.now()}.png`, {
            type: blob.type || 'image/png',
          })
          stashClipboardHandoff({ kind: 'image', file })
          setTextOffer(null)
          navigate(localize('/scrub-image'))
          return
        }
      }

      const text = event.clipboardData?.getData('text/plain')?.trim()
      if (text && text.length > 0) {
        event.preventDefault()
        setTextOffer(text)
      }
    }

    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [localize, navigate])

  const openTextSanitizer = () => {
    if (!textOffer) return
    stashClipboardHandoff({ kind: 'text', text: textOffer })
    setTextOffer(null)
    navigate(localize('/scrub-text'))
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={HOME_ROUTE} />
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-emerald-50/80 via-slate-50 to-slate-50">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(16,185,129,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(15,23,42,0.08), transparent 35%)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm">
              <ShieldCheck className="size-3.5" />
              {t.badge.long}
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-emerald-800">
              {t.home.firewallLabel}
            </p>
            <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              {route.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">{route.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LocaleLink
                to="/scrub-image"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                {t.home.scrubPhoto} <ArrowRight className="size-4" />
              </LocaleLink>
              <LocaleLink
                to="/scrub-text"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                {t.home.scrubText}
              </LocaleLink>
              <LocaleLink
                to="/pdf"
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                {t.home.scrubPdf}
              </LocaleLink>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-500">
              <ClipboardPaste className="size-4 text-emerald-700" />
              {t.home.pasteHint}
            </p>
          </div>
        </section>

        {textOffer && (
          <div
            role="status"
            className="border-b border-emerald-200 bg-emerald-50"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-emerald-950">
                <span className="font-semibold">{t.home.pasteTextTitle}</span>{' '}
                {t.home.pasteTextBody}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={openTextSanitizer}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  {t.home.pasteTextCta}
                </button>
                <button
                  type="button"
                  onClick={() => setTextOffer(null)}
                  className="inline-flex h-10 items-center rounded-lg px-3 text-sm font-medium text-emerald-900 hover:bg-emerald-100"
                >
                  {t.home.pasteDismiss}
                </button>
              </div>
            </div>
          </div>
        )}

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="modes-heading">
          <h2 id="modes-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
            {t.home.toolsHeading}
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">{t.home.toolsLead}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {t.home.tools.map((tool, i) => {
              const Icon = ICONS[i] ?? FileText
              return (
                <li
                  key={tool.to}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-slate-900 text-emerald-400">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{tool.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{tool.body}</p>
                  <LocaleLink
                    to={tool.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    {tool.cta} <ArrowRight className="size-4" />
                  </LocaleLink>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="border-y border-slate-200 bg-white" aria-labelledby="goals-heading">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <h2 id="goals-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
              {t.home.goalsHeading}
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">{t.home.goalsLead}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.home.goals.map((goal) => (
                <li key={goal.to + goal.title}>
                  <LocaleLink
                    to={goal.to}
                    className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition hover:border-emerald-300 hover:bg-emerald-50/30"
                  >
                    <h3 className="text-lg font-semibold text-slate-900">{goal.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{goal.body}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                      {goal.cta} <ArrowRight className="size-4" />
                    </span>
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6" aria-labelledby="faq-teaser-heading">
          <h2 id="faq-teaser-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
            {t.home.faqHeading}
          </h2>
          <dl className="mt-6 space-y-5">
            {teaserFaqs.map((faq) => (
              <div key={faq.q} className="border-b border-slate-100 pb-5">
                <dt className="font-semibold text-slate-900">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
          <LocaleLink
            to="/faq"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            {t.home.seeAllFaqs} <ArrowRight className="size-4" />
          </LocaleLink>
        </section>
      </main>

      <Footer />
    </div>
  )
}
