import type { Lang } from './languages'
import type { Messages } from './types'
import { deepMerge } from './merge'
import en from './en'
import es from './es'
import hi from './hi'
import pt from './pt'
import fr from './fr'
import de from './de'
import esOverlay from './overlays/es'
import hiOverlay from './overlays/hi'
import ptOverlay from './overlays/pt'
import frOverlay from './overlays/fr'
import deOverlay from './overlays/de'

/** Catalog + pre-share overlays; English fills any gaps. */
export const TRANSLATIONS: Record<Lang, Messages> = {
  en,
  es: deepMerge(deepMerge(en, es), esOverlay),
  hi: deepMerge(deepMerge(en, hi), hiOverlay),
  pt: deepMerge(deepMerge(en, pt), ptOverlay),
  fr: deepMerge(deepMerge(en, fr), frOverlay),
  de: deepMerge(deepMerge(en, de), deOverlay),
}

export function getMessages(lang: Lang): Messages {
  return TRANSLATIONS[lang] ?? en
}
