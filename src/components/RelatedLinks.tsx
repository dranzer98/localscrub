import { Link } from 'react-router-dom'
import { GOALS } from '../content/siteCopy'

const BY_TOOL: Record<string, string[]> = {
  pdf: [
    '/apartment-application-packet',
    '/compress-pdf-under-2mb',
    '/resume-privacy-scrub',
  ],
  image: ['/scrub-image', '/apartment-application-packet', '/scrub-pdf-metadata'],
  video: ['/compress-video', '/compress-pdf-under-2mb', '/scrub-image'],
}

export function RelatedLinks({
  tool,
  currentPath,
}: {
  tool: 'pdf' | 'image' | 'video'
  currentPath: string
}) {
  const paths = BY_TOOL[tool].filter((p) => p !== currentPath).slice(0, 3)
  const items = paths
    .map((path) => GOALS.find((g) => g.to === path) ?? { to: path, title: path, body: '' })
    .filter(Boolean)

  if (!items.length) return null

  return (
    <section
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-5"
      aria-labelledby="related-heading"
    >
      <h2 id="related-heading" className="text-sm font-semibold text-slate-900">
        Related tasks
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="block rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2.5 text-sm font-medium text-emerald-800 transition hover:border-emerald-200 hover:bg-emerald-50/50"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
