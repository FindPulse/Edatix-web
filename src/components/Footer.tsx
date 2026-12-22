import Link from 'next/link'
import { checkLinks, company, dataStandard, industries, sampleReport, services, type Destination } from '@/lib/site'
import { NewsletterForm } from './Chrome'
import { CookieSettingsLink } from './ConsentBanner'
import { Brand, Icon, siteWidth } from './ui'

const textLinks = (links: Destination[]) => links.map(item => <li key={item.path}><Link href={item.path} className="inline-flex min-h-11 items-center rounded-sm text-left text-sm text-[#E0E4E0] hover:text-teal-400 hover:underline">{item.name}</Link></li>)

export default function Footer() {
  const columns: [string, Destination[]][] = [['Free Checks', [...checkLinks, sampleReport]], ['Services', services], ['Industries', [...industries, { name: 'Platforms', path: '/platforms/' }]], ['Company', company]]
  return <footer className="bg-ink-900 text-white">
    <div className={`${siteWidth} pt-10`}>
      <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1.25fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-1"><Brand light/><p className="mt-2 max-w-[20ch] text-sm text-[#E0E4E0]">Product data operations for ecommerce stores.</p><a href="mailto:info@edatix.com" className="inline-flex min-h-11 items-center gap-2 text-sm text-teal-400"><Icon name="mail" size={16}/>info@edatix.com</a><p className="text-sm text-[#E0E4E0]">US business hours · Mon–Fri</p></div>
        {columns.map(([label, items]) => <div key={label}><h2 className="mb-1 font-display text-lg font-bold">{label}</h2><ul>{textLinks(items)}</ul></div>)}
      </div>
      <div id="data-health-brief" tabIndex={-1} className="mt-6 grid scroll-mt-24 gap-3 border-y border-[#626861] py-5 sm:grid-cols-2 sm:items-center">
        <div><h2 className="font-display text-xl font-bold">The Data Health Brief</h2><p className="mt-1 text-sm text-[#E0E4E0]">One practical catalog fix every two weeks.</p></div>
        <NewsletterForm/>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 py-2 text-sm text-[#E0E4E0]"><span className="py-2">© {new Date().getFullYear()} eDatix</span>{[['Privacy', '/privacy/'], ['Terms', '/terms/'], ['Data Handling', '/data-handling/']].map(([name, path]) => <Link key={path} href={path} className="inline-flex min-h-11 items-center rounded-md hover:text-teal-400">{name}</Link>)}<CookieSettingsLink/><Link href={dataStandard.path} className="inline-flex min-h-11 items-center rounded-md text-left text-sm text-teal-400 lg:ml-auto">Explore the eDatix Data Health Standard</Link></div>
    </div>
  </footer>
}
