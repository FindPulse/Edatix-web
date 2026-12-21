import { DirectoryPage, directoryCopy } from '@/components/templates'
import { groups, pageMeta } from '@/lib/site'

export const metadata = pageMeta(groups[3].hub.path, directoryCopy[3][0], directoryCopy[3][1])

export default function Page() {
  return <DirectoryPage index={3}/>
}
