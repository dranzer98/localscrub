import type { Lang } from './languages'
import type { Messages } from './types'
import en from './en'
import es from './es'
import hi from './hi'
import pt from './pt'
import fr from './fr'
import de from './de'

export const TRANSLATIONS: Record<Lang, Messages> = {
  en,
  es,
  hi,
  pt,
  fr,
  de,
}

export function getMessages(lang: Lang): Messages {
  return TRANSLATIONS[lang] ?? en
}
