import { useEffect } from 'react'
import { LANGUAGE_CODES, buildLocalizedPath, type Lang } from '../i18n/languages'
import { useI18n } from '../i18n/I18nContext'
import type { Messages } from '../i18n/types'
import { SITE_ORIGIN, type AppRoute } from '../routes'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string, attrs?: Record<string, string>) {
  const selector = attrs?.hreflang
    ? `link[rel="${rel}"][hreflang="${attrs.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    }
    document.head.appendChild(el)
  }
  el.href = href
}

function clearHreflangLinks() {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove())
}

function routeCopyFor(route: AppRoute, t: Messages): { title: string; description: string; h1: string; lead: string } {
  const map: Record<string, keyof Messages['routes']> = {
    '/': 'home',
    '/faq': 'faq',
    '/privacy': 'privacy',
    '/pdf': 'pdf',
    '/redact-pdf-offline': 'redact',
    '/apartment-application-packet': 'apartment',
    '/resume-privacy-scrub': 'resume',
    '/scrub-pdf-metadata': 'metadata',
    '/compress-pdf-under-2mb': 'compressPdf',
    '/scrub-image': 'scrubImage',
    '/scrub-text': 'scrubText',
    '/scrub-link': 'scrubLink',
    '/qr-code': 'qrCode',
    '/scrub-audio': 'scrubAudio',
    '/compress-video': 'compressVideo',
  }
  const key = map[route.path]
  if (key) return t.routes[key]
  return {
    title: route.title,
    description: route.description,
    h1: route.h1,
    lead: route.lead,
  }
}

export function localizeRoute(route: AppRoute, t: Messages): AppRoute {
  const copy = routeCopyFor(route, t)
  return { ...route, ...copy }
}

/** Keeps title, description, canonical, hreflang, and Open Graph tags in sync. */
export function DocumentMeta({ route }: { route: AppRoute }) {
  const { lang, t } = useI18n()
  const localized = localizeRoute(route, t)
  const localizedPath = buildLocalizedPath(route.path, lang)

  useEffect(() => {
    document.documentElement.lang = lang

    document.title = localized.title
    upsertMeta('name', 'description', localized.description)
    upsertMeta('property', 'og:title', localized.title)
    upsertMeta('property', 'og:description', localized.description)
    upsertMeta('property', 'og:url', `${SITE_ORIGIN}${localizedPath === '/' ? '/' : localizedPath}`)
    upsertMeta('property', 'og:locale', ogLocale(lang))
    upsertMeta('name', 'twitter:title', localized.title)
    upsertMeta('name', 'twitter:description', localized.description)
    upsertLink('canonical', `${SITE_ORIGIN}${localizedPath === '/' ? '/' : localizedPath}`)

    clearHreflangLinks()
    for (const code of LANGUAGE_CODES) {
      const href = `${SITE_ORIGIN}${buildLocalizedPath(route.path, code)}`
      upsertLink('alternate', href === `${SITE_ORIGIN}/` ? `${SITE_ORIGIN}/` : href, { hreflang: code })
    }
    upsertLink('alternate', `${SITE_ORIGIN}${buildLocalizedPath(route.path, 'en')}`, {
      hreflang: 'x-default',
    })
  }, [lang, localized.title, localized.description, localizedPath, route.path])

  return null
}

function ogLocale(lang: Lang): string {
  const map: Record<Lang, string> = {
    en: 'en_US',
    es: 'es_ES',
    hi: 'hi_IN',
    pt: 'pt_BR',
    fr: 'fr_FR',
    de: 'de_DE',
  }
  return map[lang]
}
