import { Icon, PageHero, PageSection, TileGrid, focusLink } from './ui'

export const trustIntro = 'Understand what to share, what to expect from the site, and how to reach eDatix with questions.'
export const trustContent: Record<string, string[][]> = {
  '/privacy/': [['Information you send us', 'If you email eDatix, include only the contact and store information needed for your inquiry. Don’t include customer records or login credentials.'], ['Cookies and analytics', 'With your consent, we use Google Analytics cookies to understand which pages are useful. They are off until you accept, and you can change your choice at any time with “Cookie settings” in the footer.'], ['Forms you submit', 'When you request a check, subscribe, or contact us, we use the details you enter to reply and deliver what you asked for.'], ['Other websites', 'External websites may have their own privacy policies. Refer to the policy of the service you choose to visit.'], ['Privacy inquiries', 'For questions about information you’ve shared with eDatix, contact info@edatix.com.']],
  '/terms/': [['Site examples', 'The sample report and example records are for reference. They are not a live assessment of your store.'], ['Fitment examples', 'A product visual or matching bolt pattern does not establish full compatibility. Verify fitment with a qualified source before purchase or installation.'], ['Managed services', 'For scope, pricing, and terms of paid work, contact eDatix.']],
  '/data-handling/': [['What a check reads', 'Public product pages and, where available, an optional product-only CSV. Don’t include customer, order, payment, or login data in an export.'], ['Report delivery', 'Reports are intended for the address supplied with the check. A storefront login is not needed for a read-only review.'], ['Data inquiries', 'To ask about access, retention, or deletion before sharing files, email info@edatix.com.']],
}

export default function TrustPage({ name, path }: { name: string; path: string }) {
  return <><PageHero label="Legal & trust" title={name} intro={trustIntro}/><PageSection label="Scope" title="What this covers." className="bg-white"><TileGrid items={trustContent[path]} columns="sm:grid-cols-2 lg:grid-cols-3"/><a href="mailto:info@edatix.com" className={`${focusLink} mt-4 text-teal-800`}>Contact eDatix <Icon name="mail" size={16}/></a></PageSection></>
}
