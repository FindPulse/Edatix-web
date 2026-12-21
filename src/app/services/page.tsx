import { DirectoryPage, directoryCopy } from '@/components/templates'
import { groups, pageMeta } from '@/lib/site'

export const metadata = pageMeta(groups[1].hub.path, directoryCopy[1][0], directoryCopy[1][1])

export default function Page() {
  return <DirectoryPage index={1}/>
}
