import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { eyebrow, Icon, pageH2, panel, primary, Score, secondary, siteWidth } from '@/components/ui'
import type { Level, Report, RuleReport } from '@/lib/checks/types'
import { getReport } from '@/lib/server/reports'
import { checks, walkthrough } from '@/lib/site'

export const dynamic = 'force-dynamic'
const load = cache(getReport)
export async function generateMetadata({ params }: PageProps<'/free-checks/report/[id]'>): Promise<Metadata> {
  const report = await load((await params).id)
  return { title: report ? `${checks[report.tool][0]}: ${report.host}` : 'Report not found', robots: { index: false, follow: false }, referrer: 'no-referrer' }
}

const number = (n: number) => n.toLocaleString('en-US')
const plural = (n: number, word: string) => `${number(n)} ${word}${n === 1 ? '' : 's'}`
const tone: Record<Level, string> = { blocker: 'bg-[#FCEAE8] text-[#8D2929]', high: 'bg-[#FCEAE8] text-[#8D2929]', risk: 'bg-[#FDF3DC] text-[#7A5200]', medium: 'bg-[#FDF3DC] text-[#7A5200]', low: 'bg-teal-50 text-teal-800' }
const names: Record<Level, string> = { blocker: 'Blocker', risk: 'Risk', high: 'High', medium: 'Medium', low: 'Low' }
const order: Level[] = ['blocker', 'high', 'risk', 'medium', 'low']
const worst = (r: RuleReport, rule: boolean): Level => rule ? r.findings.some(f => f.level === 'blocker') ? 'blocker' : 'risk' : r.side === 'both' ? r.level === 'blocker' ? 'high' : r.level : r.level
const SHOWN = 10

function RuleCard({ rule, asRule }: { rule: RuleReport; asRule: boolean }) {
  const level = worst(rule, asRule)
  return <details className={`${panel} group`}>
    <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-3 p-4 sm:grid-cols-[1fr_auto_auto_auto]">
      <span className="min-w-0 font-semibold">{rule.name}</span>
      <span className={`rounded-sm px-2 py-0.5 font-mono text-xs ${tone[level]}`}>{names[level]}</span>
      <span className="font-mono text-sm text-slate-500">{number(rule.failed)} of {number(rule.checked)}</span>
      <span className="justify-self-end text-teal-700 group-open:rotate-45"><Icon name="plus"/></span>
    </summary>
    <div className="border-t border-line p-4">
      {(rule.why || (asRule && rule.source)) && <p className="mb-3 max-w-[75ch] text-sm text-slate-500">{rule.why} {asRule && rule.source && <a href={rule.source.url} target="_blank" rel="noreferrer" className="font-semibold text-teal-800 underline">Read the rule: {rule.source.label}</a>}</p>}
      <ul className="divide-y divide-line">{rule.findings.slice(0, SHOWN).map((f, i) => <li key={i} className="grid gap-1 py-3 text-sm first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)] md:gap-4">
        <span className="min-w-0 break-words font-semibold">{f.url && /^https?:\/\//.test(f.url) ? <a href={f.url} target="_blank" rel="noreferrer nofollow" className="underline decoration-line underline-offset-4 hover:decoration-current">{f.product}</a> : f.product}{f.sku && <span className="block font-mono text-xs font-normal text-slate-500">{f.sku}</span>}</span>
        <span className="min-w-0 break-words text-slate-500"><span className="sr-only">What we saw: </span>{f.saw}</span>
        <span className="min-w-0 break-words text-teal-800"><span className="sr-only">Fix: </span>{f.fix}</span>
      </li>)}</ul>
      {rule.findings.length > SHOWN && <p className="mt-3 text-sm text-slate-500">{number(rule.findings.length - SHOWN)} more in the fix file.</p>}
    </div>
  </details>
}
function Section({ id, title, intro, rules, asRule }: { id: string; title: string; intro: string; rules: RuleReport[]; asRule: boolean }) {
  const open = rules.filter(r => r.findings.length).sort((a, b) => order.indexOf(worst(a, asRule)) - order.indexOf(worst(b, asRule)) || b.failed / b.checked - a.failed / a.checked)
  const passed = rules.filter(r => !r.skipped && !r.findings.length)
  return <section aria-labelledby={id} className="min-w-0"><h2 id={id} className={pageH2}>{title}</h2><p className="mt-3 max-w-[60ch] text-slate-500">{intro}</p>
    <div className="mt-6 grid gap-3">{open.map(r => <RuleCard key={r.code} rule={r} asRule={asRule}/>)}{!open.length && <p className={`${panel} p-4 text-sm`}>{passed.length ? 'No issue found in what we could see.' : 'None of these checks could run on this store.'}</p>}</div>
    {passed.length > 0 && open.length > 0 && <p className="mt-4 text-sm text-slate-500"><strong className="font-semibold text-ink-900">No issue found:</strong> {passed.map(r => r.name).join(', ')}.</p>}
  </section>
}

export default async function ReportPage({ params }: PageProps<'/free-checks/report/[id]'>) {
  const r: Report | undefined = await load((await params).id)
  if (!r) notFound()
  const data = r.rules.filter(x => x.side !== 'rule'), rule = r.rules.filter(x => x.side !== 'data'), skipped = r.rules.filter(x => x.skipped)
  const sampled = r.totalIsMinimum || r.productsTotal > r.productsChecked; const total = r.rules.reduce((n, x) => n + x.findings.length, 0)
  const sections = [
    <Section key="data" id="clean-data" title="Clean data" intro="Is every product written the same way, with nothing missing?" rules={data} asRule={false}/>,
    <Section key="rules" id="rules" title="Rules" intro="What can get a product blocked, removed or questioned?" rules={rule} asRule/>,
  ]
  if (r.focus === 'rules') sections.reverse()
  const contact = `${walkthrough.path}?store=${encodeURIComponent(r.store)}`
  return <>
    <section className="bg-ink-950 text-white"><div className={`${siteWidth} py-12 lg:py-16`}>
      <p className="font-mono text-xs tracking-[.12em] text-teal-400 uppercase">{checks[r.tool][0]}</p>
      <h1 className="mt-3 font-display text-[34px] leading-[1.05] font-bold tracking-[-.045em] break-words sm:text-[48px]">{r.host}</h1>
      <p className="mt-3 text-sm text-[#C6CEC8]">{sampled ? `${number(r.productsChecked)} of ${number(r.productsTotal)}${r.totalIsMinimum ? '+' : ''} products checked` : `${plural(r.productsChecked, 'product')} checked`} · {r.source === 'csv' ? 'from your CSV' : r.platform === 'Other' ? 'from your storefront' : `from your ${r.platform} storefront`} · {new Date(r.createdAt).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'America/New_York' })}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="grid items-center gap-5 rounded-xl border border-[#4B6558] p-6 sm:grid-cols-[auto_1fr]">{r.score === null ? <p className="font-mono text-5xl">–</p> : <Score value={r.score} compact/>}<div><h2 className="font-display text-xl font-bold">Consistency Score</h2><p className="mt-1 text-sm text-[#C6CEC8]">{r.score === null ? 'Not graded: too few checks could run on this store.' : 'How complete and consistent your product data is.'}</p></div></article>
        <article className="grid items-center gap-5 rounded-xl border border-[#4B6558] p-6 sm:grid-cols-[auto_1fr]"><p className="font-mono text-[52px] leading-none font-medium tracking-[-.08em]">{number(r.atRisk)}</p><div><h2 className="font-display text-xl font-bold">{r.atRisk === 1 ? 'Product at risk' : 'Products at risk'}</h2><p className="mt-1 text-sm text-[#C6CEC8]">{r.blockers ? `${plural(r.blockers, 'product')} can be blocked. The rest need a person to confirm.` : r.atRisk ? 'Nothing is a clear blocker. These need a person to confirm.' : 'No issue found in what we could see.'}</p></div></article>
      </div>
      {total > 0 && <a href={`/api/check/${r.id}/fixes/`} download className={`${primary} mt-6`}>Download the fix file (CSV)</a>}
    </div></section>
    <div className={`${siteWidth} grid gap-14 py-14 lg:py-20`}>
      {sections}
      {(skipped.length > 0 || r.pagesWanted > r.pagesRead) && <section><h2 className="font-display text-2xl font-bold">What we could not check</h2><p className="mt-2 text-sm text-slate-500">These do not lower your score.{r.pagesWanted > r.pagesRead && ` The store let us read ${number(r.pagesRead)} of ${number(r.pagesWanted)} product pages in the time available, so page-level checks cover those.`}</p><ul className="mt-4 divide-y divide-line border-y border-line text-sm">{skipped.map(x => <li key={x.code} className="grid gap-1 py-3 sm:grid-cols-2"><span className="font-semibold">{x.name}</span><span className="text-slate-500">{x.skipped}</span></li>)}</ul></section>}
      <section className={`${panel} grid items-center gap-5 bg-teal-50 p-6 md:grid-cols-[1fr_auto]`}><div><p className={eyebrow}>Next step</p><h2 className="mt-2 font-display text-2xl font-bold">{sampled ? 'See the full catalog, not just the sample.' : 'Want help fixing these?'}</h2><p className="mt-2 max-w-[60ch] text-slate-500">{sampled ? `This report covers ${number(r.productsChecked)} of your ${number(r.productsTotal)}${r.totalIsMinimum ? '+' : ''} products. Book a walkthrough and we’ll check all of them.` : 'Go through the report with a product data specialist and decide what to fix first.'}</p></div><Link href={contact} className={sampled ? primary : secondary}>Book a walkthrough<Icon name="arrow" size={16}/></Link></section>
      <p className="text-sm text-slate-500">This is not legal advice. Rule findings are what we could see on public pages and need a person to confirm. This link works for 90 days; anyone with the link can open it.</p>
    </div>
  </>
}
