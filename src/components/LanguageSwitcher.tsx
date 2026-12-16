import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LANGUAGE_CODES,
  LANGUAGE_NAMES,
  LANGUAGE_SHORT,
  type Lang,
} from '../i18n/languages'
import { useI18n } from '../i18n/I18nContext'
import { buildLocalizedPath } from '../i18n/languages'

/** Compact header picker: EN ▾ — switches language without leaving the studio. */
export function LanguageSwitcher() {
  const { lang, path, t } = useI18n()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const switchTo = (next: Lang) => {
    setOpen(false)
    navigate(buildLocalizedPath(path, next))
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold tracking-wide text-slate-700 transition hover:bg-slate-50"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.language}
        onClick={() => setOpen((v) => !v)}
        onBlur={(e) => {
          if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
        }}
      >
        <span aria-hidden="true">{LANGUAGE_SHORT[lang]}</span>
        <span aria-hidden="true" className="text-slate-400">
          ▾
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="absolute right-0 z-40 mt-1 min-w-[10rem] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
        >
          {LANGUAGE_CODES.map((code) => (
            <li key={code} role="option" aria-selected={code === lang}>
              <button
                type="button"
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition hover:bg-slate-50 ${
                  code === lang ? 'bg-emerald-50 font-semibold text-emerald-900' : 'text-slate-700'
                }`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => switchTo(code)}
              >
                <span>{LANGUAGE_NAMES[code]}</span>
                <span className="text-xs text-slate-400">{LANGUAGE_SHORT[code]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/**
 * Footer SEO / discovery row: native-name anchors to the equivalent localized path
 * (e.g. /redact-pdf-offline → /es/redact-pdf-offline).
 */
export function FooterLanguages() {
  const { lang, path, t } = useI18n()
  // Non-English locales for crawlable discovery; English is the default at root.
  const footerLangs = LANGUAGE_CODES.filter((code) => code !== 'en')

  return (
    <nav aria-label={t.footer.languages} className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
      {footerLangs.map((code, i) => (
        <span key={code} className="inline-flex items-center gap-x-1.5">
          {i > 0 && (
            <span className="select-none text-slate-300" aria-hidden="true">
              ·
            </span>
          )}
          <Link
            to={buildLocalizedPath(path, code)}
            className={`font-medium transition ${
              code === lang ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
            }`}
            aria-current={code === lang ? 'page' : undefined}
            hrefLang={code}
            lang={code}
          >
            {LANGUAGE_NAMES[code]}
          </Link>
        </span>
      ))}
    </nav>
  )
}
