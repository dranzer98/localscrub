import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const ScrubImagePage = lazy(() => import('./pages/ScrubImagePage.tsx'))
const CompressVideoPage = lazy(() => import('./pages/CompressVideoPage.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="grid min-h-dvh place-items-center bg-slate-50 text-sm text-slate-500">
            Loading LocalScrub tool…
          </div>
        }
      >
        <Routes>
          <Route path="/scrub-image" element={<ScrubImagePage />} />
          <Route path="/compress-video" element={<CompressVideoPage />} />
          <Route path="*" element={<App />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
