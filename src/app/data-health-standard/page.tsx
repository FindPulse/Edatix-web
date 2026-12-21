import { StandardTable } from '@/components/Interactive'
import { PageAction, PageHero, PageSection, SignalCard, TileGrid } from '@/components/ui'
import { catalog, dataStandard, pageMeta } from '@/lib/site'

const intro = 'Sixty rules across catalog, pricing, attributes, search, inventory, and media. Use the reference to see what each check looks for and which information it needs.'
export const metadata = pageMeta(dataStandard.path, 'The eDatix Data Health Standard', intro)

export default function StandardPage() {
  return <>
    <PageHero label="Data Health Standard / Reference" title="The eDatix Data Health Standard" intro={intro} actions={<PageAction item={catalog}>Check your catalog</PageAction>}>
      <SignalCard label="Data Health Standard" items={[['Coverage', '6 pillars · 60 reference rules'], ['Rule IDs', 'CAT · PRC · ATR · SEO · INV · MED'], ['Output', 'Score, findings, and next actions']]}/>
    </PageHero>
    <PageSection label="The six pillars" title="Look up a rule." className="bg-white"><StandardTable/></PageSection>
    <PageSection label="How to read the score" title="The grade is a starting point." intro="Read the grade together with coverage, severity, and the affected records. If there isn’t enough evidence for a rule, mark it as not assessed rather than as a failure." className="bg-teal-50"><TileGrid columns="sm:grid-cols-2 lg:grid-cols-5" items={[['A', '90–100'], ['B', '80–89'], ['C', '65–79'], ['D', '50–64'], ['F', 'Under 50']]}/></PageSection>
  </>
}
