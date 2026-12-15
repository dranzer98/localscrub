import { ShieldCheck, WifiOff } from 'lucide-react'

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="./" className="flex min-w-0 items-center gap-2.5" aria-label="LocalScrub home">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-900 text-emerald-400 shadow-sm">
            <ShieldCheck className="size-5" strokeWidth={2.25} />
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold leading-tight tracking-tight text-slate-900">
              LocalScrub
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">Zero-upload PDF privacy studio</span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
            title="Every file is processed in this browser tab. Nothing is sent to a server."
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="sm:hidden">0 Bytes Uploaded</span>
            <span className="hidden sm:inline">0 Bytes Uploaded — 100% Offline Ready</span>
            <WifiOff className="hidden size-3.5 sm:block" />
          </span>
          <a
            href="https://github.com/dranzer98/localscrub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            aria-label="LocalScrub source code on GitHub"
            title="Audit the source on GitHub"
          >
            <GitHubMark className="size-4.5" />
          </a>
        </div>
      </div>
    </header>
  )
}
