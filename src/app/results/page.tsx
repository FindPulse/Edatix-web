import { LinkGrid, PageAction, PageHero, PageSection } from '@/components/ui'
import { caseStudy, pageMeta, results } from '@/lib/site'

const intro = 'A regional tire retailer’s 8,000-SKU catalog had accumulated incorrect specifications, stale fitment records, and suppressed listings. eDatix audited the catalog and fixed issues at the source.'
export const metadata = pageMeta(results.path, 'Client results: 94% fewer data-related errors', intro)

export default function ResultsPage() {
  return <><PageHero label="Client results" title="94% fewer data-related errors." intro={intro} actions={<PageAction item={caseStudy}>Read the retailer case study</PageAction>}/><PageSection label="Case study" title="Catalog work in practice." className="bg-white"><LinkGrid items={[{ ...caseStudy, detail: 'An 8,000-SKU tire catalog, a three-week initial cleanup, and ongoing feed monitoring.' }]}/></PageSection></>
}
