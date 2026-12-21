import { notFound } from 'next/navigation'
import { DetailPage } from '@/components/templates'
import { platformDetails, platformSpecs } from '@/content/siteContent'
import { pageMeta, platforms, slugOf, split } from '@/lib/site'

const slugs = platforms.map(slugOf)

export const dynamicParams = false
export function generateStaticParams() { return slugs.map(slug => ({ slug })) }

export async function generateMetadata({ params }: PageProps<'/platforms/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) return {}
  const [title, intro] = platformDetails[index]
  return pageMeta(platforms[index].path, title, intro)
}

export default async function PlatformPage({ params }: PageProps<'/platforms/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) notFound()
  const [title, intro, pain] = platformDetails[index]
  const { record, scope, faq } = platformSpecs[index]
  return <DetailPage art={slugs[index]} type="platform" label={platforms[index].name} title={title} intro={intro} pain={split(pain)} fields={split(scope ?? '')} record={record} faq={faq} checkIndex={index === 7 ? 3 : 0}/>
}
