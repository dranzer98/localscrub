import { ShieldCheck, WifiOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const TOOLS = [
  { to: '/pdf', label: 'PDF' },
  { to: '/scrub-image', label: 'Images' },
  { to: '/compress-video', label: 'Video' },
  { to: '/faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy' },
] as const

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

function useIsDesktopNav() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const onChange = () => setDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return desktop
}

function ToolLinks({
  pathname,
  className,
  linkClassName,
}: {
  pathname: string
  className?: string
  linkClassName: (active: boolean) => string
}) {
  return (
    <div className={className}>
      {TOOLS.map((tool) => {
        const active = isToolActive(pathname, tool.to)
        return (
          <Link
            key={tool.to}
            to={tool.to}
            aria-current={active ? 'page' : undefined}
            className={linkClassName(active)}
          >
            {tool.label}
          </Link>
        )
      })}
    </div>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const desktop = useIsDesktopNav()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="LocalScrub home">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-900 text-emerald-400 shadow-sm">
            <ShieldCheck className="size-5" strokeWidth={2.25} />
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold leading-tight tracking-tight text-slate-900">
              LocalScrub
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">Zero-upload privacy tools</span>
          </span>
        </Link>

        <nav
          aria-label="Tools"
          aria-hidden={!desktop}
          className={`items-center gap-1 ${desktop ? 'flex' : 'hidden'}`}
        >
          <ToolLinks
            pathname={pathname}
            className="flex items-center gap-1"
            linkClassName={(active) =>
              `rounded-lg px-2.5 py-1.5 text-sm font-medium transition ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          />
        </nav>

        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
          title="Every file is processed in this browser tab. Nothing is sent to a server."
          aria-label="0 Bytes Uploaded, 100% Offline Ready"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="sm:hidden" aria-hidden="true">
            0 Bytes Uploaded
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            0 Bytes Uploaded, 100% Offline Ready
          </span>
          <WifiOff className="hidden size-3.5 sm:block" aria-hidden="true" />
        </span>
      </div>

      <nav
        aria-label="Tools"
        aria-hidden={desktop}
        className={`gap-1 border-t border-slate-100 px-4 py-1.5 ${desktop ? 'hidden' : 'flex'}`}
      >
        <ToolLinks
          pathname={pathname}
          className="flex w-full gap-1"
          linkClassName={(active) =>
            `flex-1 rounded-md py-1.5 text-center text-xs font-semibold ${
              active ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`
          }
        />
      </nav>
    </header>
  )
}
