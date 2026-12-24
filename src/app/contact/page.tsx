import { ContactForm } from '@/components/Interactive'
import { Icon, PageAction, PageHero, primary, secondary } from '@/components/ui'
import { catalog, pageMeta } from '@/lib/site'

const intro = 'Tell us where your catalog is getting stuck. Email us to discuss a 20-minute walkthrough, a one-time cleanup, or ongoing managed work.'
export const metadata = pageMeta('/contact/', 'Talk to a product data specialist', intro)

export default function ContactPage() {
  return <PageHero alignTop label="Contact / Walkthrough" title="Talk to a product data specialist." intro={intro} actions={<><a href="mailto:info@edatix.com?subject=eDatix%20walkthrough" className={primary}>Email eDatix <Icon name="mail" size={16}/></a><PageAction item={catalog} kind={secondary}>Run a check first</PageAction></>}>
    <ContactForm/>
  </PageHero>
}
