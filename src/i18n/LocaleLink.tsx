import { Link, type LinkProps } from 'react-router-dom'
import { useI18n } from './I18nContext'

/** Link that prefixes the current language (except English at root). */
export function LocaleLink({ to, ...rest }: LinkProps) {
  const { localize } = useI18n()
  const href = typeof to === 'string' ? localize(to) : to
  return <Link to={href} {...rest} />
}
