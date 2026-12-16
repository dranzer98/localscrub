import { ComparisonTable } from '../components/ComparisonTable'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { PRIVACY_SECTIONS } from '../content/privacyCopy'
import { useI18n } from '../i18n/I18nContext'
import { LocaleLink } from '../i18n/LocaleLink'
import { DocumentMeta, localizeRoute } from '../seo/DocumentMeta'
import { PRIVACY_ROUTE } from '../routes'

export default function PrivacyPage() {
  const { t } = useI18n()
  const route = localizeRoute(PRIVACY_ROUTE, t)

  return (
    <div className="flex min-h-dvh flex-col">
      <DocumentMeta route={PRIVACY_ROUTE} />
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-8 sm:px-6 print:max-w-none print:px-0 print:pt-0">
        <div className="print:hidden">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <LocaleLink to="/" className="hover:underline">
              LocalScrub
            </LocaleLink>{' '}
            · {t.privacyPage.trust}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {route.h1}
              </h1>
              <p className="mt-3 max-w-2xl text-base text-slate-600">{route.lead}</p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
            >
              {t.privacyPage.print}
            </button>
          </div>
        </div>

        <div className="mt-10 hidden print:block">
          <h1 className="text-2xl font-bold text-black">{route.h1}</h1>
          <p className="mt-2 text-sm text-neutral-700">{route.lead}</p>
          <p className="mt-1 text-xs text-neutral-500">localscrub.app</p>
        </div>

        <ol className="mt-10 list-none space-y-8 print:mt-8 print:space-y-6">
          {PRIVACY_SECTIONS.map((section, i) => (
            <li
              key={section.title}
              className="border-b border-slate-100 pb-8 last:border-0 print:border-neutral-300 print:pb-5"
            >
              <h2 className="text-xl font-semibold text-slate-900 print:text-lg print:text-black">
                <span className="text-emerald-700 print:text-neutral-600">{i + 1}.</span> {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 print:text-neutral-800">
                {section.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="print:break-inside-avoid">
          <ComparisonTable />
        </div>

        <p className="mt-10 text-sm text-slate-500 print:hidden">
          {t.privacyPage.moreFaq}{' '}
          <LocaleLink to="/faq" className="font-semibold text-emerald-700 hover:text-emerald-800">
            {t.nav.faq}
          </LocaleLink>
          {t.privacyPage.orStart}{' '}
          <LocaleLink
            to="/apartment-application-packet"
            className="font-semibold text-emerald-700 hover:text-emerald-800"
          >
            {t.privacyPage.leasePacket}
          </LocaleLink>
          .
        </p>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  )
}
