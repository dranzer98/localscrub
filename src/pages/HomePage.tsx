import { ArrowRight, FileText, ImageIcon, ShieldCheck, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { FAQS, GOALS } from '../content/siteCopy'
import { DocumentMeta } from '../seo/DocumentMeta'
import { HOME_ROUTE } from '../routes'

const TOOLS = [
  {
    to: '/pdf',
    title: 'PDF studio',
    body: 'Black out private text, merge statements with phone photos, shrink under portal limits, and export image ZIPs.',
    icon: FileText,
    cta: 'Open PDF studio',
  },
  {
    to: '/scrub-image',
    title: 'Image studio',
    body: 'Remove location from photos, crop to common form sizes, blur faces or labels, and hit soft file-size targets.',
    icon: ImageIcon,
    cta: 'Open image studio',
  },
  {
    to: '/compress-video',
    title: 'Video compress',
    body: 'Shrink MP4 and MOV clips under Discord or email caps. Encoding stays in this browser.',
    icon: Video,
    cta: 'Open video tool',
  },
] as const

export default function HomePage() {
  const teaserFaqs = FAQS.slice(0, 3)

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={HOME_ROUTE} />
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-emerald-50/80 via-slate-50 to-slate-50">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(16,185,129,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(15,23,42,0.08), transparent 35%)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm">
              <ShieldCheck className="size-3.5" />
              0 bytes uploaded · runs in your browser
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              {HOME_ROUTE.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">{HOME_ROUTE.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/apartment-application-packet"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                Start with a lease packet <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/scrub-image"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                Scrub a photo
              </Link>
              <Link
                to="/faq"
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                Read the FAQ
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="goals-heading">
          <h2 id="goals-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
            What do you need to do?
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Pick the job. LocalScrub opens the right tool with settings already aimed at that task.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GOALS.map((goal) => (
              <li key={goal.to}>
                <Link
                  to={goal.to}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/30"
                >
                  <h3 className="text-lg font-semibold text-slate-900">{goal.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{goal.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    {goal.cta} <ArrowRight className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="border-y border-slate-200 bg-white"
          aria-labelledby="tools-heading"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <h2 id="tools-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
              Or jump straight to a tool
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Same privacy promise on every route: files stay in tab memory, with no account and no upload API.
            </p>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {TOOLS.map((tool) => (
                <li
                  key={tool.to}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-5"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-slate-900 text-emerald-400">
                    <tool.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{tool.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{tool.body}</p>
                  <Link
                    to={tool.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    {tool.cta} <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6" aria-labelledby="faq-teaser-heading">
          <h2 id="faq-teaser-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
            Quick answers
          </h2>
          <dl className="mt-6 space-y-5">
            {teaserFaqs.map((faq) => (
              <div key={faq.q} className="border-b border-slate-100 pb-5">
                <dt className="font-semibold text-slate-900">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/faq"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            See all FAQs <ArrowRight className="size-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  )
}
