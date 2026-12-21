import { Faq, PageAction, PageHero, PageSection, TileGrid, homeFaq } from '@/components/ui'
import { catalog, pageMeta, walkthrough } from '@/lib/site'

const intro = 'Start with a check, agree on a scope, and hand off the work you don’t want to do in-house.'
export const metadata = pageMeta('/how-we-work/', 'How eDatix works', intro)

export default function HowWeWorkPage() {
  return <><PageHero label="Working with eDatix" title="How eDatix works." intro={intro} actions={<PageAction item={catalog}>Start with a free check</PageAction>}/><PageSection label="Process" title="Check → scope → fix → keep healthy." className="bg-white"><TileGrid items={[['Check', 'Find visible product-data gaps.'], ['Scope', 'Confirm priorities, access, and acceptance criteria.'], ['Fix', 'Validate a representative batch before rollout.'], ['Keep healthy', 'Review exceptions and recurring updates.']]}/></PageSection><PageSection label="Engagement models" title="Choose the kind of help you need." className="bg-teal-50"><TileGrid items={[['One-time cleanup', 'Get a defined fix list, implementation, and a handback.'], ['Managed monthly', 'Hand off regular catalog updates and exception review.']]} columns="sm:grid-cols-2"/></PageSection><PageSection label="Before we start" title="What we need from you." intro="Your sales channels, a product export or supplier sample if available, the outcome you want, and the minimum access needed for the approved work. We can agree on a shared tracker and point of contact during scoping."><PageAction item={walkthrough}>Discuss the scope</PageAction></PageSection><Faq items={homeFaq.slice(3)}/></>
}
