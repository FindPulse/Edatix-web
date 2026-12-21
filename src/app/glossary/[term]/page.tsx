import { notFound } from 'next/navigation'
import { LinkGrid, PageAction, PageHero, PageSection, SignalCard } from '@/components/ui'
import { glossary } from '@/content/siteContent'
import { catalog, glossaryLinks, pageMeta } from '@/lib/site'

const slugs = glossary.map(([slug]) => slug as string)

export const dynamicParams = false
export function generateStaticParams() { return slugs.map(term => ({ term })) }

export async function generateMetadata({ params }: PageProps<'/glossary/[term]'>) {
  const index = slugs.indexOf((await params).term)
  if (index < 0) return {}
  const [, name, definition] = glossary[index]
  return pageMeta(glossaryLinks[index].path, `${name}: definition`, definition)
}

export default async function TermPage({ params }: PageProps<'/glossary/[term]'>) {
  const index = slugs.indexOf((await params).term)
  if (index < 0) notFound()
  const [, name, definition, example] = glossary[index]
  return <><PageHero label="Glossary" title={name} intro={definition} actions={<PageAction item={catalog}>Check my catalog</PageAction>}><SignalCard label="In practice" items={[[name, example]]}/></PageHero><PageSection label="Related terms" title="Keep exploring."><LinkGrid items={glossaryLinks.filter((_, i) => i !== index)}/></PageSection></>
}
