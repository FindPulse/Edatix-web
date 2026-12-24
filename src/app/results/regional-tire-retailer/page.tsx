import { LinkGrid, PageSection, StudioHero, TileGrid } from '@/components/ui'
import { caseStudy, industries, pageMeta, services, tireLinks } from '@/lib/site'

const intro = 'Years of catalog changes had left the retailer with incorrect load indexes, stale fitment, and Amazon listings being suppressed. eDatix audited the catalog, corrected the feed, and set up ongoing monitoring.'
export const metadata = pageMeta(caseStudy.path, 'Case study: cleaning up an 8,000-SKU tire catalog', intro)

export default function CaseStudyPage() {
  return <><StudioHero art="regional-tire-retailer" label="Case study / Regional tire retailer" title="Cleaning up an 8,000-SKU tire catalog." intro={intro}/><PageSection label="Reported results" title="What changed after the cleanup." className="bg-white"><TileGrid items={[['94% fewer errors', 'Reduction in data-related errors.'], ['0 suppression notices', 'Reported over the following six months.'], ['3 weeks', 'Time for the initial catalog cleanup.']]} columns="md:grid-cols-3"/></PageSection><PageSection label="Related services" title="Explore the work."><LinkGrid items={[industries[0], services[0], tireLinks[0]]}/></PageSection></>
}
