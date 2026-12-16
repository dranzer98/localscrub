import { Download, QrCode, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { RelatedLinks } from '../components/RelatedLinks'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta } from '../seo/DocumentMeta'
import { matchToolRoute } from '../routes'

type Tab = 'text' | 'wifi'
type WifiAuth = 'WPA' | 'WEP' | 'nopass'
type Ecc = 'L' | 'M' | 'Q' | 'H'

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1')
}

function buildWifiPayload(ssid: string, password: string, auth: WifiAuth, hidden: boolean): string {
  const t = auth === 'nopass' ? 'nopass' : auth
  const parts = [`WIFI:T:${t}`, `S:${escapeWifi(ssid)}`]
  if (auth !== 'nopass') parts.push(`P:${escapeWifi(password)}`)
  if (hidden) parts.push('H:true')
  return `${parts.join(';')};`
}

export default function QrGeneratorPage() {
  const { t } = useI18n()
  const route = matchToolRoute('/qr-code')
  const [tab, setTab] = useState<Tab>('text')
  const [text, setText] = useState('https://localscrub.app')
  const [ssid, setSsid] = useState('')
  const [password, setPassword] = useState('')
  const [auth, setAuth] = useState<WifiAuth>('WPA')
  const [hidden, setHidden] = useState(false)
  const [fg, setFg] = useState('#0f172a')
  const [bg, setBg] = useState('#ffffff')
  const [ecc, setEcc] = useState<Ecc>('M')
  const [pngUrl, setPngUrl] = useState<string | null>(null)
  const [svg, setSvg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const payload = useMemo(() => {
    if (tab === 'wifi') {
      if (!ssid.trim()) return ''
      return buildWifiPayload(ssid.trim(), password, auth, hidden)
    }
    return text.trim()
  }, [tab, text, ssid, password, auth, hidden])

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      if (!payload) {
        setPngUrl(null)
        setSvg(null)
        return
      }
      try {
        const [dataUrl, svgMarkup] = await Promise.all([
          QRCode.toDataURL(payload, {
            errorCorrectionLevel: ecc,
            margin: 2,
            width: 512,
            color: { dark: fg, light: bg },
          }),
          QRCode.toString(payload, {
            type: 'svg',
            errorCorrectionLevel: ecc,
            margin: 2,
            color: { dark: fg, light: bg },
          }),
        ])
        if (cancelled) return
        setPngUrl(dataUrl)
        setSvg(svgMarkup)
        setError(null)
      } catch (e) {
        console.error(e)
        if (!cancelled) {
          setError(t.qr.failed)
          setPngUrl(null)
          setSvg(null)
        }
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [payload, fg, bg, ecc, t.qr.failed])

  const downloadPng = () => {
    if (!pngUrl) return
    const a = document.createElement('a')
    a.href = pngUrl
    a.download = 'localscrub-qr.png'
    a.click()
  }

  const downloadSvg = () => {
    if (!svg) return
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'localscrub-qr.svg'
    a.click()
    URL.revokeObjectURL(url)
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
          · {t.qr.crumb}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {t.routes.qrCode.h1}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.routes.qrCode.lead}</p>

        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-950">
          <p className="flex items-start gap-2 font-semibold">
            <ShieldCheck className="mt-0.5 size-4 shrink-0" />
            {t.qr.privacyHook}
          </p>
          <p className="mt-1 text-emerald-900/90">{t.qr.privacyBody}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={t.qr.tabsLabel}>
          {(
            [
              ['text', t.qr.tabText],
              ['wifi', t.qr.tabWifi],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                tab === id
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {tab === 'text' ? (
            <label className="block text-sm font-medium text-slate-700">
              {t.qr.textLabel}
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                placeholder="https://…"
              />
            </label>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                {t.qr.ssid}
                <input
                  value={ssid}
                  onChange={(e) => setSsid(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  autoComplete="off"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                {t.qr.password}
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={auth === 'nopass'}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm disabled:bg-slate-50"
                  autoComplete="off"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                {t.qr.security}
                <select
                  value={auth}
                  onChange={(e) => setAuth(e.target.value as WifiAuth)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="WPA">WPA / WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">{t.qr.none}</option>
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={hidden}
                  onChange={(e) => setHidden(e.target.checked)}
                  className="size-4 rounded border-slate-300"
                />
                {t.qr.hidden}
              </label>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm font-medium text-slate-700">
              {t.qr.fg}
              <input
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="mt-1.5 h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              {t.qr.bg}
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="mt-1.5 h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              {t.qr.ecc}
              <select
                value={ecc}
                onChange={(e) => setEcc(e.target.value as Ecc)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </select>
            </label>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {pngUrl ? (
            <img src={pngUrl} alt={t.qr.previewAlt} className="size-56 rounded-xl border border-slate-100" />
          ) : (
            <div className="grid size-56 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
              <QrCode className="size-10" />
            </div>
          )}
          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <button
              type="button"
              disabled={!pngUrl}
              onClick={downloadPng}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              <Download className="size-4" />
              {t.qr.downloadPng}
            </button>
            <button
              type="button"
              disabled={!svg}
              onClick={downloadSvg}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            >
              <Download className="size-4" />
              {t.qr.downloadSvg}
            </button>
          </div>
        </div>

        <RelatedLinks tool="qr" currentPath="/qr-code" />
      </main>
      <Footer />
    </div>
  )
}
