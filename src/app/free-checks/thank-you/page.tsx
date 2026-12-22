import { CheckSummary } from '@/components/CheckIntake'
import { LinkGrid, PageAction, PageHero, PageSection, secondary, siteWidth } from '@/components/ui'
import { FORMS_LIVE } from '@/lib/forms'
import { guideLinks, pageMeta, sampleReport, thankYou, walkthrough } from '@/lib/site'

const intro = 'Your report is designed to show the issues found, which records are affected, and what to fix first. Reports are delivered to the work email entered with the request.'
// Confirmation endpoint: never indexed and not in the sitemap.
export const metadata = pageMeta(thankYou.path, 'Check confirmation', intro, { noindex: true })

export default function ThankYouPage() {
  return <>
    {!FORMS_LIVE && <aside className="border-b border-[#B7DACD] bg-teal-50"><p className={`${siteWidth} py-3 text-sm text-teal-800`}><strong className="font-semibold">Design preview.</strong> This page shows what a merchant would see after a real request. Check intake isn’t connected yet, so no request has been received and no report will be sent.</p></aside>}
    <PageHero label="Health Check / Next steps" title="What’s in your report?" intro={intro} actions={<><PageAction item={sampleReport}>See a sample report</PageAction><PageAction item={walkthrough} kind={secondary}>Request a walkthrough</PageAction></>}><CheckSummary/></PageHero>
    <PageSection label="While you wait" title="Something useful to read."><LinkGrid items={guideLinks.slice(0, 3)}/></PageSection>
  </>
}
