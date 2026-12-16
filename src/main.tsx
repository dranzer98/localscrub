import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// Drop <noscript> from the live DOM once JS runs so crawlers/screen readers
// do not treat that fallback copy as a second footer under the app.
document.querySelectorAll('noscript').forEach((node) => node.remove())

const HomePage = lazy(() => import('./pages/HomePage.tsx'))
const FaqPage = lazy(() => import('./pages/FaqPage.tsx'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.tsx'))
const ScrubImagePage = lazy(() => import('./pages/ScrubImagePage.tsx'))
const CompressVideoPage = lazy(() => import('./pages/CompressVideoPage.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="grid min-h-dvh place-items-center bg-slate-50 text-sm text-slate-500">
            Loading LocalScrub…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/scrub-image" element={<ScrubImagePage />} />
          <Route path="/compress-video" element={<CompressVideoPage />} />
          {/* Legacy: old home was the PDF tool */}
          <Route path="/scrub-pdf" element={<Navigate to="/pdf" replace />} />
          <Route path="*" element={<App />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
