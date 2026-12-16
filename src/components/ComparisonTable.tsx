import { COMPARISON_COLUMNS, COMPARISON_ROWS } from '../content/privacyCopy'

export function ComparisonTable() {
  return (
    <section className="mt-14 print:mt-10" aria-labelledby="compare-heading">
      <h2 id="compare-heading" className="text-xl font-semibold tracking-tight text-slate-900 print:text-lg">
        How LocalScrub compares
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 print:text-neutral-700">
        Plain words, not a feature bake-off. Other sites change often; this is about where your file goes and
        whether you can verify the tool.
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm print:shadow-none">
        <table className="min-w-[40rem] w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Comparison of LocalScrub with Adobe Acrobat online tools, Smallpdf, and iLovePDF
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th scope="col" className="px-3 py-3 font-semibold text-slate-700 sm:px-4">
                Question
              </th>
              {COMPARISON_COLUMNS.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`px-3 py-3 font-semibold sm:px-4 ${
                    i === 0 ? 'bg-emerald-50 text-emerald-950' : 'text-slate-700'
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.label} className="border-b border-slate-100 last:border-0">
                <th scope="row" className="px-3 py-3 align-top font-medium text-slate-800 sm:px-4">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td
                    key={`${row.label}-${COMPARISON_COLUMNS[i]}`}
                    className={`px-3 py-3 align-top leading-relaxed text-slate-600 sm:px-4 ${
                      i === 0 ? 'bg-emerald-50/50 font-medium text-emerald-950' : ''
                    }`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
