import type { ReactNode } from 'react'
import { catalog, checkLinks, glossaryIndex, groups, industries, sampleReport, services, trustPages, walkthrough } from '@/lib/site'
import { GuideFilters } from './Interactive'
import { CheckTiles, Faq, Icon, LinkGrid, PageAction, PageHero, PageSection, SignalCard, StudioHero, TileGrid, homeFaq, lead, pageH2, panel, secondary, siteWidth, studioSecondary, eyebrow } from './ui'

export const directoryCopy = [
  ['Free ecommerce data checks for any store', 'Five ways to find catalog problems before they affect customers. Get a scored report and prioritized fixes by email.'],
  ['Ecommerce product data services, done for you', 'One team for your catalog, pricing, inventory, attributes, images, and feeds. Choose a one-time cleanup or ongoing management.'],
  ['Product data services by industry', 'The same product data team, tuned to the rules, attributes, and buying decisions in your category.'],
  ['Ecommerce platforms and marketplaces', 'Product data work that fits the way you publish, sell, and maintain a catalog across channels.'],
] as const

/** Hub page for Free Checks (0), Services (1), Industries (2) and Platforms (3). */
export function DirectoryPage({ index }: { index: number }) {
  const group = groups[index]
  const copy = directoryCopy[index]
  return <>
    {index === 0 ? <PageHero label={group.label} title={copy[0]} intro={copy[1]} actions={<PageAction item={sampleReport}>See a sample report</PageAction>}>
      <SignalCard label="Your emailed report" items={[['01 / Score', 'A readable starting point'], ['02 / Findings', 'Ranked by what to address first'], ['03 / Fix plan', 'Steps you can act on']]}/>
    </PageHero> : <StudioHero art={group.id} label={group.label} title={copy[0]} intro={copy[1]} actions={<PageAction item={catalog}>Start with a free check</PageAction>}/>}
    <PageSection label={group.label} title={['Choose the check you need.', 'What we can take off your plate.', 'Find your industry.', 'Find your sales channel.'][index]} className={index === 0 ? 'bg-teal-50' : 'bg-white'}>{index === 0 ? <CheckTiles/> : <LinkGrid items={group.links}/>}</PageSection>
    {index === 1 && <PageSection label="Engagement models" title="Two ways to work with us."><TileGrid items={[['One-time cleanup', 'We audit, fix, validate, and hand back the catalog.'], ['Managed monthly', 'We maintain recurring updates and review exceptions. Both options are quoted by scope.']]} columns="sm:grid-cols-2"/></PageSection>}
    {index === 2 && <PageSection label="More than these five" title="Don’t see your industry?" intro="If your online store runs on a complex catalog, start with a check and we’ll show you the available findings."><PageAction item={catalog}>Check my store</PageAction></PageSection>}
    {index === 0 && <PageSection label="Read-only by design" title="No store login needed." intro="The checks use observable storefront data and, for selected checks, an optional product-only export."><PageAction item={trustPages[2]} kind={secondary}>See data handling</PageAction></PageSection>}
    <Faq items={index === 0 ? homeFaq.slice(0, 4) : homeFaq.slice(2)}/>
  </>
}

const checkLabel = ['Catalog Check', 'Pricing Check', 'Attribute Check', 'SEO Check', 'Stock Snapshot']

/** Shared template for service, industry, platform and tire-specialty detail pages. */
export function DetailPage({ art, label, title, intro, pain, fields, checkIndex = 0, type, tool, record, faq }: { art: string; label: string; title: string; intro: string; pain: string[]; fields: string[]; checkIndex?: number; type: 'service' | 'industry' | 'platform' | 'specialty'; tool?: { label: string; title: string; intro: string; node: ReactNode; extra?: ReactNode }; record?: readonly [string, string, string]; faq?: (readonly string[])[] }) {
  const check = checkLinks[checkIndex]
  const headings = { service: 'What we deliver.', industry: 'The attributes we manage.', platform: 'What we can manage here.', specialty: 'What this covers.' }
  return <>
    <StudioHero art={art} label={label} title={title} intro={intro} actions={<><PageAction item={check}>Run a free {checkLabel[checkIndex]}</PageAction>{tool ? <a href="#try-it" className={studioSecondary}>Try it now <Icon name="arrow" size={16}/></a> : <PageAction item={walkthrough} kind={studioSecondary}>Book a walkthrough</PageAction>}</>}/>
    {tool && <section id="try-it" tabIndex={-1} className="scroll-mt-20 border-b border-line bg-white"><div className={`${siteWidth} py-14 lg:py-20`}><p className={eyebrow}>{tool.label}</p><h2 className={`${pageH2} mt-3 max-w-[26ch]`}>{tool.title}</h2><p className={`${lead} mt-4 max-w-[65ch] text-slate-500`}>{tool.intro}</p><div className="mt-7">{tool.node}</div>{tool.extra}</div></section>}
    <PageSection label="01 — Common problems" title="What usually breaks first." className="bg-white"><TileGrid items={pain.map(name => [name])}/></PageSection>
    <PageSection label="02 — Scope" title={headings[type]} className="bg-teal-50">{type === 'industry' ? <ul className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">{fields.map(field => <li key={field} className={`${panel} p-3 font-mono text-sm`}>{field}</li>)}</ul> : <TileGrid items={fields.map(name => [name])}/>}</PageSection>
    {record && <PageSection label="Product record · illustrative" title="What changes in the data." className="bg-white"><div className="max-w-3xl"><SignalCard label={`Example / ${record[0]}`} items={[['Before', record[1]], ['After', record[2]]]}/></div></PageSection>}
    <PageSection label="03 — How it runs" title="Review, agree, test, and maintain." intro="We confirm the scope and access first, test a sample against the relevant storefront or channel, then hand back the work or maintain it with you."><TileGrid items={[['Review', 'Identify source files and current rules.'], ['Agree', 'Confirm mappings and define acceptance criteria.'], ['Test', 'Validate a representative batch before publishing.'], ['Maintain', 'Track exceptions and confirm the next update cycle.']]}/></PageSection>
    <PageSection label="04 — Related work" title="Where to go next." className="bg-white"><LinkGrid items={type === 'service' ? [check, services[0], industries[0]] : [check, services[0], services[type === 'platform' ? 5 : 1]]}/></PageSection>
    <Faq items={faq ?? [['Can I hire you for one part of my catalog?', 'Yes. We can agree a defined batch, channel, or set of product fields before work starts.'], ['Do we have to change platforms?', 'No. We start with your current platform and its available import or export workflows.'], homeFaq[3], homeFaq[4], homeFaq[5]]}/>
  </>
}

export const resourcesIntro = 'Work through common product data problems with practical guides on catalog cleanup, fitment, variants, and stock.'

/** /resources/ and /resources/guides/ share the filtered guide library. */
export function ResourcesView({ guides }: { guides: boolean }) {
  return <>
    <PageHero label="Resources" title={guides ? 'Ecommerce product data guides' : 'Practical advice for healthier catalogs'} intro={resourcesIntro} actions={<PageAction item={glossaryIndex} kind={secondary}>Browse the glossary</PageAction>}/>
    <PageSection label="Resource library" title="Find a guide." className="bg-white"><GuideFilters/></PageSection>
  </>
}
