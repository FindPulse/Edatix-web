import type { Metadata } from 'next'
import { PageAction, PageHero, secondary } from '@/components/ui'
import { groups, home } from '@/lib/site'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return <PageHero label="404" title="This page isn’t available." intro="Return to the homepage or browse the free checks." actions={<><PageAction item={home}>Back to home</PageAction><PageAction item={groups[0].hub} kind={secondary}>Browse free checks</PageAction></>}/>
}
