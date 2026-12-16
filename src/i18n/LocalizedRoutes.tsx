import { Suspense, lazy, useMemo } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import App from '../App'
import { I18nProvider, useI18n } from './I18nContext'
import { parseLocalizedPath } from './languages'

function LocalizedRedirect({ to }: { to: string }) {
  const { localize } = useI18n()
  return <Navigate to={localize(to)} replace />
}

const HomePage = lazy(() => import('../pages/HomePage'))
const FaqPage = lazy(() => import('../pages/FaqPage'))
const PrivacyPage = lazy(() => import('../pages/PrivacyPage'))
const ScrubImagePage = lazy(() => import('../pages/ScrubImagePage'))
const ScrubTextPage = lazy(() => import('../pages/ScrubTextPage'))
const ScrubLinkPage = lazy(() => import('../pages/ScrubLinkPage'))
const QrGeneratorPage = lazy(() => import('../pages/QrGeneratorPage'))
const ScrubAudioPage = lazy(() => import('../pages/ScrubAudioPage'))
const CompressVideoPage = lazy(() => import('../pages/CompressVideoPage'))

/**
 * Rewrites the location pathname to the language-stripped app path so existing
 * route tables keep working, while the browser URL retains /{lang}/…
 */
function StrippedRoutes() {
  const location = useLocation()
  const { t } = useI18n()
  const stripped = useMemo(() => {
    const { path } = parseLocalizedPath(location.pathname)
    return { ...location, pathname: path }
  }, [location])

  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center bg-slate-50 text-sm text-slate-500">
          {t.loading}
        </div>
      }
    >
      <Routes location={stripped}>
        <Route path="/" element={<HomePage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/scrub-image" element={<ScrubImagePage />} />
        <Route path="/scrub-text" element={<ScrubTextPage />} />
        <Route path="/scrub-link" element={<ScrubLinkPage />} />
        <Route path="/qr-code" element={<QrGeneratorPage />} />
        <Route path="/scrub-audio" element={<ScrubAudioPage />} />
        <Route path="/compress-video" element={<CompressVideoPage />} />
        <Route path="/scrub-pdf" element={<LocalizedRedirect to="/pdf" />} />
        <Route path="*" element={<App />} />
      </Routes>
    </Suspense>
  )
}

export function LocalizedRoutes() {
  return (
    <I18nProvider>
      <StrippedRoutes />
    </I18nProvider>
  )
}
