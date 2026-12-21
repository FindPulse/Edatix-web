import { notFound } from 'next/navigation'
import { DetailPage } from '@/components/templates'
import { Compare, Faq, PageAction, PageSection, PlatformRow, StudioHero, TileGrid, homeFaq, pageH2, secondary, siteWidth, studioSecondary } from '@/components/ui'
import { serviceDetails } from '@/content/siteContent'
import { catalog, industries, pageMeta, services, slugOf, split, walkthrough } from '@/lib/site'

const slugs = services.map(slugOf)
const catalogIntro = 'Launch a new catalog, clean up an existing one, or hand off recurring supplier updates. We turn scattered product data into records your storefront can actually use.'

export const dynamicParams = false
export function generateStaticParams() { return slugs.map(slug => ({ slug })) }

export async function generateMetadata({ params }: PageProps<'/services/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) return {}
  if (index === 0) return pageMeta(services[0].path, 'Ecommerce catalog management services', catalogIntro)
  const [title, intro] = serviceDetails[index - 1]
  return pageMeta(services[index].path, title, intro)
}

function CatalogServicePage() {
  return <>
    <StudioHero art="catalog-management" label="Catalog Build & Management" title="Ecommerce catalog management services." intro={catalogIntro} actions={<><PageAction item={catalog}>Run a free Catalog Health Check</PageAction><PageAction item={walkthrough} kind={studioSecondary}>Book a walkthrough</PageAction></>}/>
    <PageSection label="01 — When to get help" title="When the catalog starts running you." className="bg-white"><TileGrid items={[['You’re launching a store', 'Supplier files need to become a live product catalog.'], ['Uploads happen by hand', 'Bulk updates take too long or are too risky.'], ['Changes never make it live', 'Your suppliers move faster than your storefront.'], ['Categories are inconsistent', 'Shoppers can’t browse or filter reliably.'], ['Variants keep breaking', 'Product options and parent records don’t line up.']]} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="02 — What we do" title="From raw files to sale-ready products." className="bg-teal-50"><TileGrid items={[['Supplier data normalization', 'Map multiple sources to one field structure.'], ['SKU and variant mapping', 'Set stable identifiers and parent-child relationships.'], ['Taxonomy and collections', 'Build categories and filter-ready fields.'], ['Bulk imports and validation', 'Test listings and verify changes after import.'], ['Image and content alignment', 'Match product assets and descriptions to the right SKUs.'], ['Ongoing catalog updates', 'Maintain records as supplier files and assortments change.']]} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="03 — How it runs" title="A repeatable catalog workflow." intro="Timing depends on file quality, catalog size, and destination platforms."><TileGrid items={[['Assess', 'Review source files and the current storefront.'], ['Map', 'Agree on fields, rules, and a sample batch.'], ['Publish', 'Validate and import the approved changes.'], ['Maintain', 'Document the workflow or manage updates with us.']]}/></PageSection>
    <section className="bg-ink-950 text-white"><div className={`${siteWidth} py-[72px] lg:py-24`}><p className="font-mono text-xs uppercase tracking-widest text-teal-400">04 — Before / after · illustrative</p><h2 className={`${pageH2} mt-3`}>What changes in the records.</h2><div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-teal-400">{['01 · Supplier CSV', '02 · eDatix rules', '03 · Storefront'].map(name => <span key={name} className="rounded-sm border border-[#4B6558] px-2 py-1">{name}</span>)}</div><div className="mt-7"><Compare/></div></div></section>
    <PageSection label="05 — Works with" title="Keep the systems you already use." intro="We work with storefront import tools, CSV and Excel files, supplier feeds, and APIs where available." className="bg-white"><PlatformRow/></PageSection>
    <PageSection label="06 — Industry differences" title="Map fields to what shoppers need."><TileGrid items={industries.map(item => [item.name, item.detail ?? ''])} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="07 — Related services" title="Start with the gap you need to close." className="bg-teal-50"><div className="flex flex-wrap gap-2"><PageAction item={catalog}>Check your catalog first</PageAction>{[services[1], services[4], services[5]].map(item => <PageAction key={item.path} item={item} kind={secondary}>{item.name}</PageAction>)}</div></PageSection>
    <Faq items={[['Can you build a catalog from scratch?', 'Yes. We can map supplier data, structure listings, and prepare the first import.'], ['Do you offer one-time cleanup?', 'Yes. We can scope a defined cleanup or manage updates on an ongoing basis.'], ['Can you handle multiple supplier files?', 'Yes. We match fields and identifiers and agree on source precedence before importing.'], homeFaq[4], homeFaq[5]]}/>
  </>
}

export default async function ServicePage({ params }: PageProps<'/services/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) notFound()
  if (index === 0) return <CatalogServicePage/>
  const [title, intro, pain, fields, check] = serviceDetails[index - 1]
  return <DetailPage art={slugs[index]} type="service" label={services[index].name} title={title} intro={intro} pain={split(pain)} fields={split(fields)} checkIndex={check}/>
}
