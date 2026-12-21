import { DirectoryPage, directoryCopy } from '@/components/templates'
import { groups, pageMeta } from '@/lib/site'

export const metadata = pageMeta(groups[2].hub.path, directoryCopy[2][0], directoryCopy[2][1])

export default function Page() {
  return <DirectoryPage index={2}/>
}
