import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_LANG,
  buildLocalizedPath,
  parseLocalizedPath,
  type Lang,
} from './languages'
import { getMessages } from './translations'
import type { Messages } from './types'

interface I18nValue {
  lang: Lang
  path: string
  t: Messages
  localize: (path: string) => string
}

const I18nContext = createContext<I18nValue>({
  lang: DEFAULT_LANG,
  path: '/',
  t: getMessages(DEFAULT_LANG),
  localize: (path) => buildLocalizedPath(path, DEFAULT_LANG),
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const value = useMemo(() => {
    const { lang, path } = parseLocalizedPath(location.pathname)
    return {
      lang,
      path,
      t: getMessages(lang),
      localize: (p: string) => buildLocalizedPath(p, lang),
    }
  }, [location.pathname])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  return useContext(I18nContext)
}
