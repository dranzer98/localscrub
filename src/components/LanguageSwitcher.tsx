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

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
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
        className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 ${
          compact ? '' : 'sm:px-2.5'
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.language}
        onClick={() => setOpen((v) => !v)}
        onBlur={(e) => {
          if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
        }}
      >
        <span aria-hidden="true">{LANGUAGE_SHORT[lang]}</span>
        <span className="hidden sm:inline">{LANGUAGE_NAMES[lang]}</span>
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

/** Compact footer language links. */
export function FooterLanguages() {
  const { lang, path, t } = useI18n()

  return (
    <nav aria-label={t.footer.languages} className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="text-slate-400">{t.footer.languages}:</span>
      {LANGUAGE_CODES.map((code) => (
        <Link
          key={code}
          to={buildLocalizedPath(path, code)}
          className={`text-xs font-semibold transition ${
            code === lang ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-current={code === lang ? 'page' : undefined}
          hrefLang={code}
        >
          {LANGUAGE_SHORT[code]}
        </Link>
      ))}
    </nav>
  )
}
