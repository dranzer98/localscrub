import { ShieldCheck, WifiOff } from 'lucide-react'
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

export function Header() {
  const { pathname } = useLocation()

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

        <nav aria-label="Tools" className="hidden items-center gap-1 sm:flex">
          {TOOLS.map((tool) => {
            const active = isToolActive(pathname, tool.to)
            return (
              <Link
                key={tool.to}
                to={tool.to}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tool.label}
              </Link>
            )
          })}
        </nav>

        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
          title="Every file is processed in this browser tab. Nothing is sent to a server."
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="sm:hidden">0 Bytes Uploaded</span>
          <span className="hidden sm:inline">0 Bytes Uploaded, 100% Offline Ready</span>
          <WifiOff className="hidden size-3.5 sm:block" />
        </span>
      </div>
      <nav aria-label="Tools" className="flex gap-1 border-t border-slate-100 px-4 py-1.5 sm:hidden">
        {TOOLS.map((tool) => {
          const active = isToolActive(pathname, tool.to)
          return (
            <Link
              key={tool.to}
              to={tool.to}
              aria-current={active ? 'page' : undefined}
              className={`flex-1 rounded-md py-1.5 text-center text-xs font-semibold ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              {tool.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
