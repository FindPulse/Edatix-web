import TrustPage, { trustIntro } from '@/components/TrustPage'
import { pageMeta, trustPages } from '@/lib/site'

const page = trustPages[2]
export const metadata = pageMeta(page.path, page.name, trustIntro)

export default function Page() {
  return <TrustPage name={page.name} path={page.path}/>
}
