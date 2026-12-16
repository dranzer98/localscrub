import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'

const BY_TOOL: Record<string, string[]> = {
  pdf: ['/scrub-text', '/scrub-image', '/compress-pdf-under-2mb'],
  image: ['/scrub-text', '/pdf', '/compress-video'],
  text: ['/scrub-image', '/pdf', '/compress-video'],
  video: ['/scrub-image', '/scrub-text', '/pdf'],
}

export function RelatedLinks({
  tool,
  currentPath,
}: {
  tool: 'pdf' | 'image' | 'text' | 'video'
  currentPath: string
}) {
  const { t } = useI18n()
  const paths = BY_TOOL[tool].filter((p) => p !== currentPath).slice(0, 3)
  const items = paths.map((path) => {
    const fromGoals = t.home.goals.find((g) => g.to === path)
    const fromTools = t.home.tools.find((g) => g.to === path)
    return fromGoals ?? fromTools ?? { to: path, title: path, body: '', cta: '' }
  })

  if (!items.length) return null

  return (
    <section
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-5"
      aria-labelledby="related-heading"
    >
      <h2 id="related-heading" className="text-sm font-semibold text-slate-900">
        {t.related}
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.to}>
            <LocaleLink
              to={item.to}
              className="block rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2.5 text-sm font-medium text-emerald-800 transition hover:border-emerald-200 hover:bg-emerald-50/50"
            >
              {item.title}
            </LocaleLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
