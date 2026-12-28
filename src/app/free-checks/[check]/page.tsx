import Link from 'next/link'
import { notFound } from 'next/navigation'
import CheckIntake from '@/components/CheckIntake'
import { CheckTiles, Faq, Icon, PageAction, PageSection, Report, SignalCard, TileGrid, eyebrow, focusLink, homeFaq, panel } from '@/components/ui'
import { diagnosticRuleCodes, diagnostics } from '@/content/siteContent'
import { checkLinks, checkSlugs, pageMeta, sampleReport } from '@/lib/site'

export const dynamicParams = false
export function generateStaticParams() { return checkSlugs.map(check => ({ check })) }

export async function generateMetadata({ params }: PageProps<'/free-checks/[check]'>) {
  const index = checkSlugs.indexOf((await params).check)
  if (index < 0) return {}
  return pageMeta(checkLinks[index].path, diagnostics[index].title, diagnostics[index].intro)
}

export default async function CheckPage({ params }: PageProps<'/free-checks/[check]'>) {
  const index = checkSlugs.indexOf((await params).check)
  if (index < 0) notFound()
  const check = checkLinks[index]
  const data = diagnostics[index]
  return <>
    <CheckIntake index={index}/>
    <PageSection label="01 — What we check" title="The small gaps that add up." intro={data.csv ? 'Checks depend on what’s visible on your storefront or included in the optional product export.' : 'This check reviews what’s available on sampled public product pages.'} className="bg-white"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{data.rules.map((rule, i) => { const code = diagnosticRuleCodes[index][i]; return <Link key={rule} href={`/data-health-standard/?rule=${code}`} data-page-card="" className={`${panel} flex min-h-13 items-center gap-3 p-4`}><span className={eyebrow}>{code}</span><span className="flex-1 text-sm font-semibold">{rule}</span><Icon name="arrow" size={15}/></Link> })}</div></PageSection>
    <PageSection label="02 — Your report" title="See what’s inside the report." intro="A score, the issues behind it, and a prioritized fix list. This example uses a fictional store." className="bg-teal-50"><div className="max-w-2xl">{index === 0 ? <Report value={64}/> : <SignalCard label="Example finding · illustrative" items={[[data.finding, data.fix]]}/>}</div><PageAction item={sampleReport} kind={`${focusLink} mt-3 text-teal-800`}>Open sample report</PageAction></PageSection>
    <PageSection label="03 — Why it matters" title="Better data makes products easier to buy."><TileGrid items={[['Search visibility', 'Complete categories and attributes help people find products.'], ['Fewer avoidable returns', 'Consistent variants show buyers what they’re choosing.'], ['Less ad waste', 'Correct availability routes shoppers to items they can buy.']]} columns="md:grid-cols-3"/></PageSection>
    <PageSection label="04 — What happens next" title="From findings to fixes." className="bg-white"><TileGrid items={[['Open your report', 'See the score and the priority fixes as soon as the check ends.'], ['Talk it through, if you like', 'Ask a product data specialist for a walkthrough.'], ['Fix it your way', 'Use the list yourself or get eDatix to implement it.']]} columns="md:grid-cols-3"/></PageSection>
    <PageSection label="05 — Other free checks" title="Want a closer look?" className="bg-teal-50"><CheckTiles exclude={check}/></PageSection>
    <Faq items={[index === 0 ? homeFaq[0] : ['What does this check cover?', data.intro], homeFaq[1], ['Will this change my store?', 'No. The check is read-only and doesn’t require a store login.'], ['Where do my results go?', 'Your report opens on screen at a private link that works for 90 days.']]}/>
  </>
}
