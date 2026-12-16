import { WifiOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { BrandMark } from './BrandMark'
import { LanguageSwitcher } from './LanguageSwitcher'

function useIsDesktopNav() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => setDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return desktop
}

function isToolActive(pathname: string, to: string): boolean {
  if (to === '/pdf') {
    return (
      pathname === '/pdf' ||
      pathname.startsWith('/redact-pdf') ||
      pathname.startsWith('/apartment-') ||
      pathname.startsWith('/resume-') ||
      pathname.startsWith('/scrub-pdf') ||
      pathname.startsWith('/compress-pdf')
    )
  }
  return pathname === to
}

export function Header() {
  const { path, t } = useI18n()
  const desktop = useIsDesktopNav()

  const tools = [
    { to: '/scrub-image', label: t.nav.images },
    { to: '/scrub-text', label: t.nav.text },
    { to: '/scrub-link', label: t.nav.links },
    { to: '/pdf', label: t.nav.pdf },
    { to: '/scrub-audio', label: t.nav.audio },
    { to: '/compress-video', label: t.nav.video },
    { to: '/qr-code', label: t.nav.qr },
  ] as const

  const faqActive = path === '/faq'
  const privacyActive = path === '/privacy'

  const infoLinkClass = (active: boolean) =>
    `rounded-lg px-2 py-1.5 text-xs font-medium transition lg:px-2.5 lg:text-sm ${
      active
        ? 'bg-slate-900 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  const infoChipClass = (active: boolean) =>
    `inline-flex items-center rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
      active
        ? 'bg-slate-900 text-white'
        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
    }`

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6">
        <LocaleLink to="/" className="flex min-w-0 items-center gap-2.5" aria-label={t.nav.homeAria}>
          <BrandMark className="h-8 w-auto shrink-0 sm:h-9" />
          <span className="min-w-0">
            <span className="block text-lg font-semibold leading-tight tracking-tight text-slate-900">
              LocalScrub
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">{t.tagline}</span>
          </span>
        </LocaleLink>

        <nav
          aria-label={t.nav.toolsAria}
          aria-hidden={!desktop}
          className={`items-center gap-1 ${desktop ? 'flex' : 'hidden'}`}
        >
          {tools.map((tool) => {
            const active = isToolActive(path, tool.to)
            return (
              <LocaleLink
                key={tool.to}
                to={tool.to}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-2 py-1.5 text-xs font-medium transition lg:px-2.5 lg:text-sm ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tool.label}
              </LocaleLink>
            )
          })}
          <LocaleLink
            to="/faq"
            aria-current={faqActive ? 'page' : undefined}
            className={infoLinkClass(faqActive)}
          >
            {t.nav.faq}
          </LocaleLink>
          <LocaleLink
            to="/privacy"
            aria-current={privacyActive ? 'page' : undefined}
            className={infoLinkClass(privacyActive)}
          >
            {t.nav.privacy}
          </LocaleLink>
        </nav>

        <div className="flex items-center gap-2">
          {!desktop && (
            <>
              <LocaleLink
                to="/faq"
                aria-current={faqActive ? 'page' : undefined}
                className={infoChipClass(faqActive)}
              >
                {t.nav.faq}
              </LocaleLink>
              <LocaleLink
                to="/privacy"
                aria-current={privacyActive ? 'page' : undefined}
                className={infoChipClass(privacyActive)}
              >
                {t.nav.privacy}
              </LocaleLink>
            </>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
            title={t.badge.title}
            aria-label={t.badge.long}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="sm:hidden" aria-hidden="true">
              {t.badge.short}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              {t.badge.long}
            </span>
            <WifiOff className="hidden size-3.5 sm:block" aria-hidden="true" />
          </span>
          <LanguageSwitcher />
        </div>
      </div>

      <nav
        aria-label={t.nav.toolsAria}
        aria-hidden={desktop}
        className={`gap-1 border-t border-slate-100 px-4 py-1.5 ${desktop ? 'hidden' : 'flex'}`}
      >
        {tools.map((tool) => {
          const active = isToolActive(path, tool.to)
          return (
            <LocaleLink
              key={tool.to}
              to={tool.to}
              aria-current={active ? 'page' : undefined}
              className={`flex-1 rounded-md py-1.5 text-center text-[11px] font-semibold sm:text-xs ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              {tool.label}
            </LocaleLink>
          )
        })}
      </nav>
    </header>
  )
}
