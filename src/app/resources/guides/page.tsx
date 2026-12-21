import { ResourcesView, resourcesIntro } from '@/components/templates'
import { guideIndex, pageMeta } from '@/lib/site'

export const metadata = pageMeta(guideIndex.path, 'Ecommerce product data guides', resourcesIntro)

export default function GuidesPage() {
  return <ResourcesView guides/>
}
