import { PageAction, PageHero, PageSection, PlatformRow, SignalCard, TileGrid } from '@/components/ui'
import { about, pageMeta, walkthrough } from '@/lib/site'

const intro = 'eDatix grew out of tire and wheel ecommerce, where a missing fitment field or stale stock file can derail a sale. We apply that same attention to detail across complex online catalogs.'
export const metadata = pageMeta(about.path, 'About eDatix: the data team behind fast-moving ecommerce stores', intro)

export default function AboutPage() {
  return <><PageHero label="About eDatix" title="The data team behind fast-moving ecommerce stores." intro={intro} actions={<PageAction item={walkthrough}>Talk to the team</PageAction>}><SignalCard label="Where we started / What we do" items={[['Specialty', 'Tires & Wheels'], ['Work', 'Catalog operations and product data'], ['Who it’s for', 'Stores with complex, fast-changing catalogs']]}/></PageHero><PageSection label="What guides the work" title="Measured, owned, and explained." className="bg-white"><TileGrid items={[['Measured, not guessed', 'Document the source of findings.'], ['Own the outcome', 'Test what makes it to the storefront.'], ['Plain answers', 'Explain what changed and what still needs attention.']]} columns="md:grid-cols-3"/></PageSection><PageSection label="Tools & platforms" title="Work where your data lives."><PlatformRow extras={['SQL Server', 'PostgreSQL', 'Python']}/></PageSection></>
}
