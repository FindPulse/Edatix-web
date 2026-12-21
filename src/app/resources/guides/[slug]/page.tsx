import { notFound } from 'next/navigation'
import { LinkGrid, PageAction, PageHero, PageSection, eyebrow, focusLink, lead, panel } from '@/components/ui'
import { articles } from '@/content/siteContent'
import { checkLinks, guideLinks, pageMeta } from '@/lib/site'

const slugs: string[] = articles.map(article => article.slug)

export const dynamicParams = false
export function generateStaticParams() { return slugs.map(slug => ({ slug })) }

export async function generateMetadata({ params }: PageProps<'/resources/guides/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) return {}
  return pageMeta(guideLinks[index].path, articles[index].title, articles[index].summary)
}

export default async function GuidePage({ params }: PageProps<'/resources/guides/[slug]'>) {
  const index = slugs.indexOf((await params).slug)
  if (index < 0) notFound()
  const article = articles[index]
  return <>
    <PageHero label={`Field guide / ${article.topic}`} title={article.title} intro={article.summary}/>
    <PageSection label="Guide" title="Step by step." className="bg-white"><div className="grid gap-6 md:grid-cols-[.7fr_1.3fr]"><nav aria-label="In this guide" data-page-card="" className={`${panel} h-fit p-4`}><p className={eyebrow}>In this guide</p><ol className="mt-2">{article.sections.map(([name], i) => <li key={name}><a href={`#guide-${i}`} className={`${focusLink} text-left text-teal-800`}>{i + 1}. {name}</a></li>)}</ol></nav><div className="grid gap-6">{article.sections.map(([name, detail], i) => <div key={name} id={`guide-${i}`} data-page-card="" tabIndex={-1} className={`${panel} scroll-mt-24 p-5`}><h3 className="font-display text-2xl font-bold">{name}</h3><p className={`${lead} mt-2 text-slate-500`}>{detail}</p>{i === 1 && <div className="mt-4"><PageAction item={checkLinks[article.check]}>Run the matching check</PageAction></div>}</div>)}<p className="text-sm text-slate-500">Prepared by the eDatix product data team.</p></div></div></PageSection>
    <PageSection label="Keep reading" title="Related guides."><LinkGrid items={guideLinks.filter((_, i) => i !== index)}/></PageSection>
  </>
}
