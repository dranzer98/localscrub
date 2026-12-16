import { useMemo } from 'react'
import { ComparisonTable } from '../components/ComparisonTable'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta, localizeRoute } from '../seo/DocumentMeta'
import { JsonLd } from '../seo/JsonLd'
import { FAQ_ROUTE, SITE_ORIGIN } from '../routes'

export default function FaqPage() {
  const { t, localize } = useI18n()
  const route = localizeRoute(FAQ_ROUTE, t)

  const faqLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    }),
    [t.faqs],
  )

  const howToLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: t.tips.pdfHeading,
      description: route.description,
      totalTime: 'PT5M',
      step: t.tips.pdf.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.title,
        text: step.body,
        url: `${SITE_ORIGIN}${localize('/pdf')}`,
      })),
    }),
    [t.tips.pdf, t.tips.pdfHeading, route.description, localize],
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={FAQ_ROUTE} />
      <JsonLd id="faq-page" data={faqLd} />
      <JsonLd id="faq-howto" data={howToLd} />
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-8 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <LocaleLink to="/" className="hover:underline">
            LocalScrub
          </LocaleLink>{' '}
          · {t.faqPage.help}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{route.h1}</h1>
        <p className="mt-3 text-base text-slate-600">{route.lead}</p>

        <div className="mt-10 flex flex-wrap gap-2">
          <LocaleLink
            to="/pdf"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {t.nav.pdf}
          </LocaleLink>
          <LocaleLink
            to="/scrub-image"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {t.nav.images}
          </LocaleLink>
          <LocaleLink
            to="/compress-video"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {t.nav.video}
          </LocaleLink>
          <LocaleLink
            to="/privacy"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {t.nav.privacy}
          </LocaleLink>
        </div>

        <section className="mt-14" aria-labelledby="howto-heading">
          <h2 id="howto-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            {t.faqPage.howtoHeading}
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {t.tips.pdf.map((step, i) => (
              <li key={step.title}>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  {i + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="usecases-heading">
          <h2 id="usecases-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            {t.faqPage.usecasesHeading}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.home.goals.map((item) => (
              <li key={item.to} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">
                  <LocaleLink to={item.to} className="hover:text-emerald-800">
                    {item.title}
                  </LocaleLink>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <ComparisonTable />

        <section className="mt-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            {t.faqPage.faqHeading}
          </h2>
          <dl className="mt-6 space-y-5">
            {t.faqs.map((faq) => (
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
