import { LinkGrid, PageHero, PageSection } from '@/components/ui'
import { glossaryIndex, glossaryLinks, pageMeta } from '@/lib/site'

const intro = 'Plain-language definitions of the terms behind catalog, feed, and fitment work.'
export const metadata = pageMeta(glossaryIndex.path, 'Product data glossary', intro)

export default function GlossaryPage() {
  return <><PageHero label="Resources / Glossary" title="Product data glossary." intro={intro}/><PageSection label="Definitions" title="Browse the glossary." className="bg-white"><LinkGrid items={glossaryLinks}/></PageSection></>
}
