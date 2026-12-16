import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ComparisonTable } from '../components/ComparisonTable'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { FAQS, PDF_STEPS, USE_CASES } from '../content/siteCopy'
import { DocumentMeta } from '../seo/DocumentMeta'
import { JsonLd } from '../seo/JsonLd'
import { FAQ_ROUTE, SITE_ORIGIN } from '../routes'

export default function FaqPage() {
  const faqLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    }),
    [],
  )

  const howToLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to scrub a PDF offline with LocalScrub',
      description: FAQ_ROUTE.description,
      totalTime: 'PT5M',
      step: PDF_STEPS.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.title,
        text: step.body,
        url: `${SITE_ORIGIN}/pdf`,
      })),
    }),
    [],
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={FAQ_ROUTE} />
      <JsonLd id="faq-page" data={faqLd} />
      <JsonLd id="faq-howto" data={howToLd} />
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-8 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Link to="/" className="hover:underline">
            LocalScrub
          </Link>{' '}
          · Help
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {FAQ_ROUTE.h1}
        </h1>
        <p className="mt-3 text-base text-slate-600">{FAQ_ROUTE.lead}</p>

        <div className="mt-10 flex flex-wrap gap-2">
          <Link
            to="/pdf"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            PDF studio
          </Link>
          <Link
            to="/scrub-image"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Image studio
          </Link>
          <Link
            to="/compress-video"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Video compress
          </Link>
          <Link
            to="/privacy"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            How privacy works
          </Link>
        </div>

        <section className="mt-14" aria-labelledby="howto-heading">
          <h2 id="howto-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            How the PDF studio works
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {PDF_STEPS.map((step, i) => (
              <li key={step.title}>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="usecases-heading">
          <h2 id="usecases-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            Common use cases
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {USE_CASES.map((item) => (
              <li key={item.to} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">
                  <Link to={item.to} className="hover:text-emerald-800">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <ComparisonTable />

        <section className="mt-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            Privacy FAQ
          </h2>
          <dl className="mt-6 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.q} className="border-b border-slate-100 pb-5 last:border-0">
                <dt>
                  <h3 className="text-base font-semibold text-slate-900">{faq.q}</h3>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  )
}
