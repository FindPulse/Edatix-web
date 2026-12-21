import { DirectoryPage, directoryCopy } from '@/components/templates'
import { groups, pageMeta } from '@/lib/site'

export const metadata = pageMeta(groups[0].hub.path, directoryCopy[0][0], directoryCopy[0][1])

export default function Page() {
  return <DirectoryPage index={0}/>
}
