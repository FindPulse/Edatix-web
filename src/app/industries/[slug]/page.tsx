import { notFound } from 'next/navigation'
import { DetailPage } from '@/components/templates'
import { industryDetails, industrySpecs } from '@/content/siteContent'
import { industries, pageMeta, slugOf, split } from '@/lib/site'

// Tires & Wheels (index 0) has its own static route at /industries/tires-wheels/.
const slugs = industries.map(slugOf)

export const dynamicParams = false
export function generateStaticParams() { return slugs.slice(1).map(slug => ({ slug })) }

export async function generateMetadata({ params }: PageProps<'/industries/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 1) return {}
  const [title, intro] = industryDetails[index - 1]
  return pageMeta(industries[index].path, title, intro)
}

export default async function IndustryPage({ params }: PageProps<'/industries/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 1) notFound()
  const [title, intro, pain, fields] = industryDetails[index - 1]
  const { record, faq } = industrySpecs[index - 1]
  return <DetailPage art={slugs[index]} type="industry" label={industries[index].name} title={title} intro={intro} pain={split(pain)} fields={split(fields)} record={record} faq={faq}/>
}
