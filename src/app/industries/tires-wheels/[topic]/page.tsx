import { notFound } from 'next/navigation'
import { DetailPage } from '@/components/templates'
import FitmentChatbot from '@/components/tools/FitmentChatbot'
import ToolRequestForm from '@/components/tools/ToolRequestForm'
import WheelVisualizer from '@/components/tools/WheelVisualizer'
import { PageAction, secondary } from '@/components/ui'
import { walkthrough } from '@/lib/site'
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
  const tool = slug === 'fitment-chatbot'
    ? { label: 'Live demo · Fitment chatbot', title: 'Ask it what fits.', intro: 'Pick a vehicle or type a question. The assistant answers with factory tire sizes and bolt pattern, and checks whether another size is a close match.', node: <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]"><FitmentChatbot/><ToolRequestForm/></div> }
    : slug === 'wheel-visualizer'
      ? { label: 'Live demo · Wheel visualizer', title: 'See the wheel on the vehicle.', intro: 'Choose a tire size, a fitment level, and a wheel. Your selection is saved in the link, so you can share it.', node: <WheelVisualizer/>, extra: <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper p-4"><p className="flex-1 text-sm text-slate-500"><strong className="text-ink-900">One-car photo demo.</strong> Production visualizers combine licensed vehicle photography, transparent wheel images, and fitment data. eDatix builds and integrates them for tire and wheel retailers.</p><PageAction item={walkthrough} kind={secondary}>Talk to us about building yours</PageAction></div> }
      : undefined
  return <DetailPage art={slug} type="specialty" label="Tires & Wheels" title={title} intro={intro} pain={split(pains ?? fields)} fields={split(scope ?? fields)} record={record} faq={faq} checkIndex={index === 1 ? 1 : 0} tool={tool}/>
}
