import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { LocalizedRoutes } from './i18n/LocalizedRoutes'

// Drop <noscript> from the live DOM once JS runs so crawlers/screen readers
// do not treat that fallback copy as a second footer under the app.
document.querySelectorAll('noscript').forEach((node) => node.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LocalizedRoutes />
    </BrowserRouter>
  </StrictMode>,
)
