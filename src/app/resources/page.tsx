import { ResourcesView, resourcesIntro } from '@/components/templates'
import { blog, pageMeta } from '@/lib/site'

export const metadata = pageMeta(blog.path, 'Practical advice for healthier catalogs', resourcesIntro)

export default function ResourcesPage() {
  return <ResourcesView guides={false}/>
}
