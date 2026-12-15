import { useEffect } from 'react'
import { canonicalUrl, type AppRoute } from '../routes'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

/** Keeps title, description, canonical, and Open Graph tags in sync with the active route. */
export function DocumentMeta({ route }: { route: AppRoute }) {
  useEffect(() => {
    document.title = route.title
    upsertMeta('name', 'description', route.description)
    upsertMeta('property', 'og:title', route.title)
    upsertMeta('property', 'og:description', route.description)
    upsertMeta('property', 'og:url', canonicalUrl(route.path))
    upsertMeta('name', 'twitter:title', route.title)
    upsertMeta('name', 'twitter:description', route.description)
    upsertLink('canonical', canonicalUrl(route.path))
  }, [route])

  return null
}
