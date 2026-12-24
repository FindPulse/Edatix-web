import Link from 'next/link'
import type { ReactNode } from 'react'
import { catalog, checkLinks, platformNames, type Destination } from '@/lib/site'
export { platformNames }
import HeroImage from './HeroImage'

const paths: Record<string, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  color: <><circle cx="9" cy="10" r="6"/><circle cx="15" cy="14" r="6"/></>,
  type: <><path d="M4 19 10 5l6 14M6 15h8m6-5v9m-2 0h4"/></>,
  box: <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 9 9-4m-9 4L3 8m9 4v9"/>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16m8-16v16"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  diagonal: <path d="M6 18 18 6M7 6h11v11"/>,
  price: <path d="M12 2v20m5-16H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
}

export function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export function Brand({ light = false }: { light?: boolean }) {
  const mark = light ? '#5DCAA5' : '#0F6E56'
  const points = Array.from({ length: 8 }, (_, i) => [19 + 14 * Math.cos(i * Math.PI / 4), 19 + 14 * Math.sin(i * Math.PI / 4)].map(n => Math.round(n * 1000) / 1000))
  return <div className="flex items-center gap-2.5">
    <svg width="35" height="35" viewBox="0 0 38 38" aria-hidden="true">
      <polygon points={points.map(p => p.join(',')).join(' ')} fill="none" stroke={mark} strokeWidth="1.25"/>
      {points.map(([x, y], i) => <g key={i}><path d={`M19 19 ${x} ${y}`} stroke={mark} strokeWidth="1.25"/><circle cx={x} cy={y} r="2.45" fill={mark}/></g>)}
      <circle cx="19" cy="19" r="3.15" fill={mark}/>
    </svg>
    <span className="font-display text-[28px] font-bold tracking-[-.065em]">eDatix<span style={{ color: mark }}>.</span></span>
  </div>
}

export function Score({ value, compact = false }: { value: number; compact?: boolean }) {
  const grade = value >= 90 ? 'A' : value >= 80 ? 'B' : value >= 65 ? 'C' : value >= 50 ? 'D' : 'F'
  const color = value >= 80 ? '#1F9D6B' : value >= 50 ? '#E0A100' : '#D64545'
  return <div className={`relative mx-auto ${compact ? 'w-31' : 'w-43 sm:w-47'}`} role="img" aria-label={`Catalog Health Score: ${value} out of 100, grade ${grade}`}>
    <svg viewBox="0 0 180 180" className="block w-full" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => <path key={i} d={`M90 ${i % 4 === 0 ? 3 : 5}v${i % 4 === 0 ? 5 : 3}`} transform={`rotate(${i * 7.5} 90 90)`} stroke={i % 4 === 0 ? '#687770' : '#47524D'}/>)}
      <circle cx="90" cy="90" r="70" stroke="#424541" strokeWidth="8" fill="none"/>
      <circle cx="90" cy="90" r="70" stroke={color} strokeWidth="8" fill="none" transform="rotate(-90 90 90)" strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} className="transition-all duration-500"/>
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 font-mono text-white" aria-hidden="true">
      <span className={`${compact ? 'text-3xl' : 'text-[52px]'} leading-none font-medium tracking-[-.08em]`}>{value}<span className="ml-1 text-xs tracking-normal text-[#C6CEC8]">/100</span></span>
      <span className="rounded-sm border border-white/20 px-2 py-0.5 text-xs" style={{ color: value < 50 ? '#FFAAAA' : value < 80 ? '#F2C960' : '#85DCB5' }}>GRADE {grade}</span>
    </div>
  </div>
}

export const eyebrow = 'font-mono text-xs font-medium uppercase tracking-[.12em] text-teal-700'
export const panel = 'rounded-xl border border-line bg-white'
export const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-500 px-4 text-sm font-semibold text-ink-950 hover:bg-amber-600'
export const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ink-900 px-4 text-sm font-semibold hover:bg-teal-50'
export const inputClass = 'min-h-11 w-full rounded-md border border-[#8D938D] bg-white px-3 text-sm'
export const siteWidth = 'mx-auto w-full max-w-[1264px] px-4 sm:px-8'
export const focusLink = 'inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-teal-50 hover:text-teal-800'
export const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-black/10'
export const pageH1 = 'font-display text-[40px] leading-[1.02] font-bold tracking-[-.055em] sm:text-[54px] xl:text-[64px]'
export const pageH2 = 'font-display text-[30px] leading-[1.08] font-bold tracking-[-.045em] sm:text-[44px]'
export const lead = 'text-base leading-relaxed sm:text-lg'
export const studioSecondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white px-4 py-2 text-sm font-semibold text-white hover:bg-white/10'
export const darkOutline = 'inline-flex min-h-11 items-center gap-2 rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10'

export const issues = [
  ['412', 'Products missing attributes', 'Fill missing filter fields'],
  ['96', 'Variants with inconsistent sizes', 'Standardize size values'],
  ['38', 'Live products at zero stock', 'Align storefront availability'],
]
const rows = [
  ['WHL-1840', '18″ alloy wheel', 'Missing', 'Bolt pattern: 5×114.3'],
  ['APP-2208', 'Trail overshirt', 'Inconsistent', 'Size: XL'],
  ['HME-0316', 'Oak side table', 'Missing', 'Image assigned'],
]
export const homeFaq = [
  ['What is a Catalog Health Check?', 'A read-only review of product information, with a score and a ranked list of issues to address.'],
  ['Is the check really free?', 'Yes. You don’t need a card or a sales call to request the check.'],
  ['Which platforms do you work with?', 'We work with Shopify, WooCommerce, BigCommerce, Magento and marketplace catalogs.'],
  ['Do you need access to my store?', 'The check uses public product pages and, optionally, a product CSV. No store login is needed for the check.'],
  ['How is service pricing decided?', 'We quote based on catalog size, sales channels, and the scope of work.'],
  ['How fast can you start?', 'We confirm the start date after reviewing your data sources and scope.'],
]

/** Light sections get the Make "light card" hover and keyboard-focus feedback on any [data-page-card] child. */
export function PageSection({ label, title, intro, className = '', children }: { label: string; title: string; intro?: string; className?: string; children: ReactNode }) {
  const neutral = className === '' || className === 'bg-white'
  const cardFeedback = neutral ? '[&_[data-page-card]]:transition-[background-color,border-color,box-shadow,translate] [&_[data-page-card]]:duration-200 hover:[&_[data-page-card]:hover]:border-[#83B6A5] hover:[&_[data-page-card]:hover]:bg-[#F0FAF6] hover:[&_[data-page-card]:hover]:shadow-md motion-safe:hover:[&_[data-page-card]:hover]:-translate-y-0.5 [&_[data-page-card]:is(:focus-visible,:has(:focus-visible))]:border-[#83B6A5] [&_[data-page-card]:is(:focus-visible,:has(:focus-visible))]:bg-[#F0FAF6]' : ''
  return <section className={className}><div className={`${siteWidth} py-[72px] lg:py-24`}><div className={eyebrow}>{label}</div><h2 className={`${pageH2} mt-3 max-w-[26ch]`}>{title}</h2>{intro && <p className={`${lead} mt-4 max-w-[65ch] text-slate-500`}>{intro}</p>}<div className={`mt-7 sm:mt-9 ${cardFeedback}`}>{children}</div></div></section>
}

export function TileGrid({ items, columns = 'sm:grid-cols-2 lg:grid-cols-4' }: { items: (readonly string[])[]; columns?: string }) {
  return <div className={`grid gap-3 ${columns}`}>{items.map(([label, detail], i) => <article key={label} data-page-card="" className={`${panel} p-5`}><span className={eyebrow}>{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-display text-xl font-bold">{label}</h3>{detail && <p className="mt-2 text-sm leading-relaxed text-slate-500">{detail}</p>}</article>)}</div>
}

export function Faq({ items }: { items: (readonly string[])[] }) {
  return <PageSection label="FAQ" title="Good to know." className="bg-white"><div className="max-w-3xl divide-y divide-line border-y border-line">{items.map(([q, a]) => <details key={q} className="group"><summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-semibold">{q}<span className="shrink-0 text-teal-700 group-open:rotate-45"><Icon name="plus"/></span></summary><p className="pb-4 text-base text-slate-500">{a}</p></details>)}</div></PageSection>
}

export function PlatformRow({ extras = [] }: { extras?: string[] }) {
  return <ul className="flex flex-wrap gap-2">{[...platformNames, ...extras].map(name => <li key={name} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-500">{name}</li>)}</ul>
}

export function PageAction({ item, children, kind = primary }: { item: Destination; children: ReactNode; kind?: string }) {
  return <Link href={item.path} className={kind}>{children}<Icon name="arrow" size={16}/></Link>
}

export function Report({ value = 62 }: { value?: number }) {
  return <article className="relative isolate overflow-hidden rounded-[20px] border border-[#46544B] bg-ink-950 text-white shadow-[0_16px_40px_#1a1a1926]">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_75%_10%,#204537,transparent_70%)] bg-size-[24px_24px,24px_24px,100%_100%]"/>
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-[#46544B] px-4 py-3 font-mono text-xs tracking-wider sm:px-5"><span>CATALOG HEALTH REPORT</span><span className="text-teal-400">● ILLUSTRATIVE</span></div>
    <div className="grid items-center gap-3 p-4 sm:grid-cols-[auto_1fr] sm:p-5"><Score value={value} compact/><ul className="grid gap-2">{issues.map(([count, label, fix], i) => <li key={label} className="flex items-start gap-2 rounded-md border border-[#46544B] bg-[#222A25] px-2.5 py-2.5"><span className={`min-w-8 font-mono text-sm ${i === 0 ? 'text-[#FFAAAA]' : 'text-[#F2C960]'}`}>{count}</span><span className="text-sm leading-tight">{label}<span className="mt-1 block text-sm text-[#C6CEC8]">{fix}</span></span></li>)}</ul></div>
    <p className="border-t border-[#46544B] px-4 py-3 font-mono text-xs text-[#D5DCD6] sm:px-5">NORTHLINE OUTFITTERS · SAMPLE DATA ONLY</p>
  </article>
}

export function Compare() {
  return <div className="grid gap-3 md:grid-cols-2">{[false, true].map(after => <article key={String(after)} className="rounded-xl border border-[#4B6558] bg-[#222A25] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-xl font-bold">{after ? 'After cleanup' : 'Before cleanup'}</h3><span className={`font-mono text-lg ${after ? 'text-teal-400' : 'text-[#F2C960]'}`}>{after ? '91' : '54'} / 100</span></div><ul className="mt-3 divide-y divide-[#4B6558] border-t border-[#4B6558]">{rows.map(([sku, name, issue, fix]) => <li key={sku} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5 text-sm"><span>{name}<span className="ml-2 font-mono text-xs text-[#D5DCD6]">{sku}</span></span><span className={after ? 'text-teal-400' : 'text-[#F2C960]'}>{after ? fix : issue}</span></li>)}</ul></article>)}</div>
}

export function CheckTiles({ exclude }: { exclude?: Destination }) {
  return <div className={`grid gap-3 ${exclude ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>{checkLinks.filter(item => item !== exclude).map(item => {
    const featured = !exclude && item === catalog
    return <article key={item.path} className={`flex flex-col items-start rounded-xl border p-5 ${featured ? 'border-[#4B6558] bg-ink-950 text-white sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-6' : 'border-line bg-white'}`}><span className={featured ? 'text-teal-400' : 'text-teal-700'}><Icon name={item.icon ?? 'grid'} size={22}/></span><h3 className="mt-2 font-display text-xl leading-tight font-bold">{item.name}</h3><p className={`mt-2 text-sm leading-relaxed ${featured ? 'text-[#D5DCD6]' : 'text-slate-500'}`}>{item.detail}</p>{featured && <div className="my-2 self-center"><Score value={62} compact/></div>}<PageAction item={item} kind={`${focusLink} mt-auto ${featured ? 'text-teal-400' : 'text-teal-800'}`}>Run check</PageAction></article>
  })}</div>
}

export function SignalCard({ label, items }: { label: string; items: (readonly [string, string])[] }) {
  return <aside className="min-w-0 rounded-[20px] border border-[#4B6558] bg-ink-950 p-5 text-white sm:p-6"><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">{label}</p><dl className="mt-4 divide-y divide-[#4B6558] border-y border-[#4B6558]">{items.map(([name, detail]) => <div key={`${name}:${detail}`} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4"><dt className="text-sm font-semibold">{name}</dt><dd className="font-mono text-sm leading-relaxed wrap-anywhere text-[#D5DCD6]">{detail}</dd></div>)}</dl></aside>
}

/** alignTop: for tall side panels (forms) — text sits at the top and stays in view while the panel scrolls. */
export function PageHero({ label, title, intro, actions, children, alignTop = false }: { label: string; title: string; intro: string; actions?: ReactNode; children?: ReactNode; alignTop?: boolean }) {
  return <section className="border-b border-line"><div className={`${siteWidth} grid gap-7 lg:gap-15 ${alignTop ? 'items-start py-12 lg:py-16' : 'items-center py-14 lg:py-20'} ${children ? 'md:grid-cols-[1.15fr_1fr]' : ''}`}><div className={alignTop ? 'md:sticky md:top-28 md:pt-6' : undefined}><p className={eyebrow}>{label}</p><h1 className={`${pageH1} mt-4 max-w-[19ch]`}>{title}</h1><p className={`${lead} mt-5 max-w-[58ch] text-slate-500`}>{intro}</p>{actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}</div>{children}</div></section>
}

const studioArt: Record<string, [string, string]> = {
  'auto-parts': ['A machined brake rotor and caliper', 'Year / make / model|Interchange|Compatibility'],
  'health-supplements': ['Supplement bottles and capsules in a dark studio', 'Serving size|Ingredients|Pack count'],
  'fashion-apparel': ['Folded knitwear and a sneaker', 'Size|Colour|Material'],
  'home-furniture': ['An upholstered lounge chair and lamp', 'Dimensions|Finish|Freight class'],
  'catalog-management': ['Labeled products on shelves beside a laptop displaying a catalog table', 'Supplier CSV|SKU mapping|Storefront'],
  'product-data-enrichment': ['Precision measuring tools beside product samples', 'Attributes|Units|Taxonomy'],
  'pricing-management': ['Product tags and a handheld pricing tool', 'Regular price|MAP|Exceptions'],
  'inventory-management': ['Stockroom shelving with green-lit inventory', 'Availability|Supplier stock|Sync'],
  'product-image-services': ['Studio lighting and a camera for product photography', 'Hero image|Variants|Media QA'],
  'product-feed-management': ['The same boot listed on a phone, tablet, and laptop', 'Channel fields|Feed rules|Listing QA'],
  'ecommerce-automation': ['Packages moving through an automated conveyor', 'Triggers|Validation|Exceptions'],
  'shopify': ['A mobile storefront beside an open parcel holding the same ceramic product', 'Metafields|Variants|Collections'],
  'woocommerce': ['A laptop with a product editor, next to a sample product and notebook', 'Attributes|CSV imports|Variations'],
  'bigcommerce': ['Three monitors showing different storefronts', 'Options|Categories|Channels'],
  'magento': ['A dense product attribute table with a server rack in the background', 'Attribute sets|Configurable products|Store views'],
  'amazon': ['A marketplace seller scanning a barcode on a poly mailer', 'ASIN|Variations|Listing health'],
  'ebay': ['A phone on a tripod photographing a wheel, headlight, and brake parts for a listing', 'Item specifics|Vehicle fitment|Listings'],
  'walmart': ['Fulfillment shelves and a handheld device', 'Item setup|GTIN|Availability'],
  'google-merchant-center': ['A laptop with shopping thumbnails and a magnifying lens', 'Product feeds|Availability|Diagnostics'],
  'fitment-data': ['A wheel hub with a precision measuring caliper', 'ACES / PIES|Bolt pattern|Offset'],
  'map-pricing': ['A tire with a plain pricing tag', 'MAP policy|Price checks|Exceptions'],
  'freight-tax': ['An oversized tire secured to a freight pallet', 'Dimensions|LTL|Freight class'],
  'fitment-chatbot': ['A phone with vehicle lookup chat bubbles beside an alloy wheel', 'Vehicle lookup|Fitment data|Compatibility'],
  'wheel-visualizer': ['A wheel rim in front of a sports car', 'Vehicle|Wheel imagery|Preview'],
  services: ['A catalog workstation with product samples and a scanner', 'Normalize|Validate|Maintain'],
  industries: ['A studio arrangement of products from several industries', 'Fitment|Ingredients|Materials|Dimensions'],
  platforms: ['A shipping workstation with packages, scanner, and monitors', 'Storefronts|Marketplaces|Feeds'],
  'regional-tire-retailer': ['Illustrative warehouse aisle with racks of tires on both sides', 'Illustrative image'],
}

/** Dark hero with the page-specific image from public/edatix-heroes/{art}.webp. */
export function StudioHero({ art, label, title, intro, actions }: { art: string; label: string; title: string; intro: string; actions?: ReactNode }) {
  const key = art in studioArt ? art : 'services'
  const [description, specs] = studioArt[key]
  return <section data-studio-hero="" className="bg-ink-950 bg-[radial-gradient(ellipse_at_85%_52%,#163329,transparent_66%)] text-white">
    <div className={`${siteWidth} grid items-center gap-8 py-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-13 lg:py-20`}>
      <div><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">{label}</p><h1 className={`${pageH1} mt-4 max-w-[19ch]`}>{title}</h1><p className={`${lead} mt-5 max-w-[58ch] text-[#D5DCD6]`}>{intro}</p>{actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}</div>
      <figure className="min-w-0 overflow-hidden rounded-[20px] border border-[#4B6558] bg-[#202822]">
        <HeroImage src={`/edatix-heroes/${key}.webp`} alt={description} label={label}/>
        <figcaption className="flex flex-wrap gap-2 border-t border-[#4B6558] p-3 font-mono text-xs text-teal-400">{specs.split('|').map(spec => <span key={spec} className="rounded-sm border border-[#4B6558] px-2 py-1">{spec}</span>)}</figcaption>
      </figure>
    </div>
  </section>
}

export function LinkGrid({ items }: { items: Destination[] }) {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <article key={item.path} data-page-card="" className={`${panel} flex flex-col p-5 ${item.flagship ? 'border-[#B7DACD]' : ''}`}><div className={eyebrow}>{item.flagship ? 'Flagship industry' : item.path.split('/')[1]?.replaceAll('-', ' ') || 'eDatix'}</div><h3 className="mt-2 font-display text-xl font-bold">{item.name}</h3>{item.detail && <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.detail}</p>}<Link className={`${focusLink} mt-3 self-start text-teal-800`} href={item.path} aria-label={`Explore ${item.name}`}>Explore <Icon name="arrow" size={16}/></Link></article>)}</div>
}
