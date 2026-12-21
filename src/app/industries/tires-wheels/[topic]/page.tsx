import { notFound } from 'next/navigation'
import { DetailPage } from '@/components/templates'
import { tireSpecs, tireTopics } from '@/content/siteContent'
import { pageMeta, split, tireLinks } from '@/lib/site'

const slugs: string[] = tireTopics.map(([slug]) => slug)

export const dynamicParams = false
export function generateStaticParams() { return slugs.map(topic => ({ topic })) }

export async function generateMetadata({ params }: PageProps<'/industries/tires-wheels/[topic]'>) {
  const index = slugs.indexOf((await params).topic)
  if (index < 0) return {}
  const [, title, intro] = tireTopics[index]
  return pageMeta(tireLinks[index].path, title, intro)
}

export default async function TireTopicPage({ params }: PageProps<'/industries/tires-wheels/[topic]'>) {
  const index = slugs.indexOf((await params).topic)
  if (index < 0) notFound()
  const [slug, title, intro, fields] = tireTopics[index]
  const { record, pains, scope, faq } = tireSpecs[index]
  // The fitment chatbot and wheel visualizer still link out to the live tools on www.edatix.io (see launch notes).
  return <DetailPage art={slug} type="specialty" label="Tires & Wheels" title={title} intro={intro} pain={split(pains ?? fields)} fields={split(scope ?? fields)} record={record} faq={faq} checkIndex={index === 1 ? 1 : 0} liveUrl={index >= 3 ? `https://www.edatix.io/${slug}` : undefined}/>
}
