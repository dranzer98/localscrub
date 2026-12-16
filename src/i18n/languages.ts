export const LANGUAGE_CODES = ['en', 'es', 'hi', 'pt', 'fr', 'de'] as const

export type Lang = (typeof LANGUAGE_CODES)[number]

export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
  hi: 'हिन्दी',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
}

/** Short codes shown in the switcher (EN, ES, …). */
export const LANGUAGE_SHORT: Record<Lang, string> = {
  en: 'EN',
  es: 'ES',
  hi: 'HI',
  pt: 'PT',
  fr: 'FR',
  de: 'DE',
}

export const DEFAULT_LANG: Lang = 'en'

export function isLang(value: string | undefined | null): value is Lang {
  return !!value && (LANGUAGE_CODES as readonly string[]).includes(value)
}

/**
 * Split a pathname into language + app path without the lang prefix.
 * English lives at the root (`/pdf`); other languages use `/es/pdf`.
 */
export function parseLocalizedPath(pathname: string): { lang: Lang; path: string } {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  const segments = normalized.split('/').filter(Boolean)
  const maybeLang = segments[0]

  if (maybeLang && isLang(maybeLang) && maybeLang !== 'en') {
    const rest = segments.slice(1).join('/')
    return { lang: maybeLang, path: rest ? `/${rest}` : '/' }
  }

  return { lang: DEFAULT_LANG, path: normalized === '' ? '/' : normalized }
}

/** Build a localized href. English omits the prefix. */
export function buildLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  const normalized = clean.replace(/\/+$/, '') || '/'
  if (lang === DEFAULT_LANG) return normalized
  if (normalized === '/') return `/${lang}`
  return `/${lang}${normalized}`
}

export function stripLangFromPath(pathname: string): string {
  return parseLocalizedPath(pathname).path
}
