import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { articles, diagnostics, diagnosticRuleCodes, glossary, industryDetails, industrySpecs, platformDetails, platformSpecs, serviceDetails, standard, standardMeasures, tireSpecs, tireTopics } from './siteContent'

const navigation = [
  ['overview', 'Overview', 'grid'],
  ['color', 'Color system', 'color'],
  ['typography', 'Typography', 'type'],
  ['components', 'Core components', 'box'],
  ['layout', 'Layout & spacing', 'layout'],
] as const

const palette = [
  ['Ink 950', '#1A1A19', 'Dark surfaces'],
  ['Ink 900', '#2C2C2A', 'Primary text'],
  ['Teal 700', '#0F6E56', 'Brand primary'],
  ['Teal 800', '#0A5240', 'Teal hover'],
  ['Teal 400', '#5DCAA5', 'Data on dark'],
  ['Teal 50', '#EAF7F2', 'Tinted surfaces'],
  ['Amber 500', '#F2A93B', 'Primary CTA'],
  ['Amber 600', '#D98E1F', 'CTA hover'],
  ['Paper', '#FAFAF7', 'Page surface'],
  ['Line', '#E4E4DF', 'Hairline borders'],
  ['Slate 500', '#6B6B66', 'Secondary text'],
] as const
const scoreColors = [
  ['Score red', '#D64545', '0–49 · F'],
  ['Score amber', '#E0A100', '50–79 · D–C'],
  ['Score green', '#1F9D6B', '80–100 · B–A'],
] as const
const checks = [
  ['Catalog Health Check', 'Find missing data, duplicates, broken images, and category gaps.', 'grid'],
  ['Pricing Health Check', 'Spot missing prices and compare-at errors.', 'price'],
  ['Attribute & Variant Consistency Check', 'Find mismatched sizes, colours, units, and options.', 'layout'],
  ['Product SEO Check', 'Review titles, meta descriptions, alt text, and schema.', 'search'],
  ['Stock Status Snapshot', 'See what’s live but unsellable.', 'box'],
] as const
const rows = [
  ['WHL-1840', '18″ alloy wheel', 'Missing', 'Bolt pattern: 5×114.3'],
  ['APP-2208', 'Trail overshirt', 'Inconsistent', 'Size: XL'],
  ['HME-0316', 'Oak side table', 'Missing', 'Image assigned'],
]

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

function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Brand({ light = false }: { light?: boolean }) {
  const mark = light ? '#5DCAA5' : '#0F6E56'
  const points = Array.from({ length: 8 }, (_, i) => [19 + 14 * Math.cos(i * Math.PI / 4), 19 + 14 * Math.sin(i * Math.PI / 4)])
  return <div className="flex items-center gap-2.5">
    <svg width="35" height="35" viewBox="0 0 38 38" aria-hidden="true">
      <polygon points={points.map(p => p.join(',')).join(' ')} fill="none" stroke={mark} strokeWidth="1.25"/>
      {points.map(([x, y], i) => <g key={i}><path d={`M19 19 ${x} ${y}`} stroke={mark} strokeWidth="1.25"/><circle cx={x} cy={y} r="2.45" fill={mark}/></g>)}
      <circle cx="19" cy="19" r="3.15" fill={mark}/>
    </svg>
    <span className="font-display text-[28px] font-bold tracking-[-.065em]">eDatix<span style={{ color: mark }}>.</span></span>
  </div>
}

function Score({ value, compact = false }: { value: number; compact?: boolean }) {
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

const eyebrow = 'font-mono text-xs font-medium uppercase tracking-[.12em] text-teal-700'
const panel = 'rounded-xl border border-line bg-white'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-500 px-4 text-sm font-semibold text-ink-950 hover:bg-amber-600'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ink-900 px-4 text-sm font-semibold hover:bg-teal-50'
const inputClass = 'min-h-11 w-full rounded-md border border-[#8D938D] bg-white px-3 text-sm'

function SectionHeading({ n, title, detail }: { n: string; title: string; detail: string }) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
    <div><div className={eyebrow}>{n}</div><h2 className="mt-1 font-display text-[30px] leading-tight font-bold tracking-[-.045em] sm:text-[36px]">{title}</h2></div>
    <p className="text-sm text-slate-500">{detail}</p>
  </div>
}

type Destination = { name: string; path: string; detail?: string; icon?: string; flagship?: boolean }
const services: Destination[] = [
  ['Catalog Build & Management', 'catalog-management', 'Build, clean up, and maintain your catalog.'],
  ['Product Data Enrichment & Attributes', 'product-data-enrichment', 'Give every product complete, useful data.'],
  ['Pricing & MAP Management', 'pricing-management', 'Keep prices and policies aligned.'],
  ['Inventory & Stock Sync', 'inventory-management', 'Keep supplier and storefront stock in sync.'],
  ['Product Images & Media', 'product-image-services', 'Give every product the right images.'],
  ['Feeds & Marketplace Listings', 'product-feed-management', 'Prepare cleaner listings for every channel.'],
  ['Store Automation & Integrations', 'ecommerce-automation', 'Take repeat work out of your data operations.'],
].map(([name, slug, detail]) => ({ name, path: `/services/${slug}/`, detail }))
const industries: Destination[] = [
  { name: 'Tires & Wheels', path: '/industries/tires-wheels/', detail: 'Fitment, ACES/PIES, MAP, and freight.', flagship: true },
  { name: 'Auto Parts & Accessories', path: '/industries/auto-parts/', detail: 'Year, make, model, and interchange.' },
  { name: 'Health & Supplements', path: '/industries/health-supplements/', detail: 'Ingredients, serving sizes, and variants.' },
  { name: 'Fashion & Apparel', path: '/industries/fashion-apparel/', detail: 'Size, colour, fit, and material.' },
  { name: 'Home & Furniture', path: '/industries/home-furniture/', detail: 'Dimensions, finishes, and freight classes.' },
]
const platforms: Destination[] = [
  ['Shopify', 'shopify'], ['WooCommerce', 'woocommerce'], ['BigCommerce', 'bigcommerce'], ['Magento', 'magento'],
  ['Amazon', 'amazon'], ['eBay & eBay Motors', 'ebay'], ['Walmart Marketplace', 'walmart'], ['Google Merchant Center', 'google-merchant-center'],
].map(([name, slug]) => ({ name, path: `/platforms/${slug}/` }))
const checkLinks: Destination[] = checks.map(([name, detail, icon], index) => ({
  name, detail, icon, path: `/free-checks/${['catalog-health-check', 'pricing-health-check', 'attribute-variant-check', 'product-seo-check', 'stock-status-snapshot'][index]}/`,
}))
const [catalog] = checkLinks
const sampleReport = { name: 'Sample report', path: '/free-checks/sample-report/' }
const walkthrough = { name: 'Book a walkthrough', path: '/contact/' }
const dataStandard = { name: 'Data Health Standard', path: '/data-health-standard/' }
const results = { name: 'Results', path: '/results/' }
const about = { name: 'About', path: '/about/' }
const blog = { name: 'Blog', path: '/resources/' }
const newsletter = { name: 'Newsletter', path: '#data-health-brief' }
const company = [about, { name: 'How We Work', path: '/how-we-work/' }, results, dataStandard, blog, { name: 'Contact', path: '/contact/' }]
const groups = [
  { id: 'checks', label: 'Free Checks', links: checkLinks, hub: { name: 'Explore all checks', path: '/free-checks/' } },
  { id: 'services', label: 'Services', links: services, hub: { name: 'Explore all services', path: '/services/' } },
  { id: 'industries', label: 'Industries', links: industries, hub: { name: 'Explore all industries', path: '/industries/' } },
  { id: 'platforms', label: 'Platforms', links: platforms, hub: { name: 'Explore all platforms', path: '/platforms/' } },
  { id: 'resources', label: 'Resources', links: [blog, { name: 'Guides', path: '/resources/guides/' }, { name: 'Glossary', path: '/glossary/' }, dataStandard, newsletter], hub: blog },
]
const desktopNav = [groups[0], groups[1], groups[2], groups[3], results, groups[4], about]
const siteWidth = 'mx-auto w-full max-w-[1264px] px-4 sm:px-8'
const focusLink = 'inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-teal-50 hover:text-teal-800'
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-black/10'

const home = { name: 'Home', path: '/' }
const thankYou = { name: 'Check confirmation', path: '/free-checks/thank-you/' }
const caseStudy = { name: 'Regional tire retailer', path: '/results/regional-tire-retailer/' }
const trustPages = [
  { name: 'Privacy Policy', path: '/privacy/' },
  { name: 'Terms of Use', path: '/terms/' },
  { name: 'Data Handling', path: '/data-handling/' },
]
const guideIndex = groups[4].links[1]
const glossaryIndex = groups[4].links[2]
const guideLinks = articles.map(({title, slug, summary}) => ({ name: title, path: `/resources/guides/${slug}/`, detail: summary }))
const glossaryLinks = glossary.map(([slug, name, detail]) => ({ name, path: `/glossary/${slug}/`, detail }))
const tireLinks = tireTopics.map(([slug, name, detail]) => ({ name, path: `${industries[0].path}${slug}/`, detail }))
const sitePages: Destination[] = [home, ...checkLinks, ...services, ...industries, ...platforms, ...groups.map(group => group.hub), ...company, guideIndex, glossaryIndex, ...trustPages, ...guideLinks, ...glossaryLinks, ...tireLinks, sampleReport, thankYou, caseStudy]
const pagePath = (path: string) => path.replace(/\/+$/, '') || '/'
const findPage = (path: string) => sitePages.find(item => pagePath(item.path) === pagePath(path))
function readPage() {
  const { hash, pathname, search } = window.location
  if (hash === '#card-lab') return { view: 'card-lab', query: '' }
  if (hash === '#site-shell') return { view: 'shell', query: '' }
  if (hash && !hash.startsWith('#/')) return { view: 'design', query: '' }
  const [path, query = ''] = hash.startsWith('#/') ? hash.slice(1).split('?') : [pathname, search.slice(1)]
  const original = pagePath(path) === pagePath(import.meta.env.BASE_URL) ? '/' : pagePath(path)
  const guideAlias = articles.find(article => original === `/resources/${article.slug}`)
  const view = guideAlias ? `/resources/guides/${guideAlias.slug}` : original === '/results/discounted-wheel-warehouse' ? '/results' : original
  return { view, query }
}

function SiteShell({ view, query }: { view: string; query: string }) {
  const [announcement, setAnnouncement] = useState(true)
  const [menu, setMenu] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileGroup, setMobileGroup] = useState('')
  const [dest, setDest] = useState<Destination | null>(null)
  const [showBar, setShowBar] = useState(false)
  const [barDismissed, setBarDismissed] = useState(false)
  const [store, setStore] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [clean, setClean] = useState(false)
  const [confirmation, setConfirmation] = useState<{ name: string; email: string } | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mobileRef = useRef<HTMLDialogElement>(null)
  const destRef = useRef<HTMLDialogElement>(null)
  const bandRef = useRef<HTMLElement>(null)
  const mobileButton = useRef<HTMLButtonElement>(null)
  const dialogReturn = useRef<HTMLElement | null>(null)
  const group = groups.find(item => item.id === menu)
  const mainRef = useRef<HTMLElement>(null)
  const shellPreview = view === 'shell'
  const anchorCheck = checkLinks.some(item => pagePath(item.path) === view) || view === pagePath(thankYou.path)
  useEffect(() => {
    if (!(view === pagePath(dataStandard.path) && new URLSearchParams(query).has('rule'))) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
    document.title = view === '/' ? 'Ecommerce Product Data Services | eDatix' : `${findPage(view)?.name ?? (shellPreview ? 'Global elements' : 'Page not found')} | eDatix`
  }, [view, query, shellPreview])

  useEffect(() => {
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight
      setShowBar(range > 0 && window.scrollY / range >= 0.4)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    update()
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); resize.disconnect() }
  }, [])

  useEffect(() => {
    if (!menu) return
    function outside(e: PointerEvent) { if (!headerRef.current?.contains(e.target as Node)) setMenu('') }
    function escape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      setMenu('')
      document.getElementById(`nav-${menu}`)?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [menu])

  useEffect(() => {
    if (!bandRef.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setClean(true); observer.disconnect() }
    }, { threshold: 0.45 })
    observer.observe(bandRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (dest && !destRef.current?.open) destRef.current?.showModal()
  }, [dest])

  function open(item: Destination, url = '') {
    dialogReturn.current = mobileOpen ? mobileButton.current : group ? document.getElementById(`nav-${group.id}`) : document.activeElement as HTMLElement
    mobileRef.current?.close()
    setMenu('')
    if (item.path.startsWith('#')) {
      const target = document.getElementById(item.path.slice(1))
      target?.scrollIntoView({ block: 'center' })
      target?.focus({ preventScroll: true })
      return
    }
    if (!shellPreview && findPage(item.path)) {
      const next = `#${item.path}${url ? `?store=${encodeURIComponent(url)}` : ''}`
      if (window.location.hash !== next) window.location.hash = next
      else { window.scrollTo(0, 0); mainRef.current?.focus({ preventScroll: true }) }
      return
    }
    setStore(url)
    setSubmitted(false)
    setDest(item)
  }
  const isCheck = !!dest && checkLinks.some(item => item.path === dest.path)
  const cta = (label = 'Run a free check') => <button type="button" className={primary} onClick={() => open(catalog)}>{label}<span className="hidden sm:inline-flex"><Icon name="arrow" size={16}/></span></button>
  const textLinks = (links: Destination[]) => links.map(item => <li key={item.path}><button type="button" onClick={() => open(item)} className="min-h-11 rounded-sm text-left text-sm text-[#E0E4E0] hover:text-teal-400 hover:underline">{item.name}</button></li>)
  const renderMenuItems = (items: Destination[]) => items.map(item => <li key={item.path}><button type="button" onClick={() => open(item)} className="flex min-h-11 w-full items-start gap-2 rounded-md px-3 py-2.5 text-left hover:bg-teal-50">
    {item.icon && <span className="mt-0.5 shrink-0 text-teal-700"><Icon name={item.icon} size={17}/></span>}
    <span><span className="block text-sm font-semibold">{item.name}{item.flagship && <span className="ml-1.5 inline-block rounded-full bg-teal-50 px-2 py-0.5 font-mono text-xs text-teal-800">FLAGSHIP</span>}</span>{item.detail && <span className="mt-0.5 block text-sm text-slate-500">{item.detail}</span>}</span>
  </button></li>)

  return <div className="min-h-screen bg-paper text-ink-900">
    {!shellPreview && <p id="make-review-notice" className="bg-teal-50 px-4 py-2 text-center text-sm text-teal-800">Make review site · Check and newsletter forms do not submit or send email.</p>}
    {shellPreview && <div className="border-b border-line bg-[#EAF7F2]">
      <div className={`${siteWidth} flex flex-wrap items-center justify-between gap-x-3`}>
        <a href="#overview" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-teal-800"><span className="rotate-180"><Icon name="arrow" size={16}/></span> Design system</a>
        <span className="py-2 font-mono text-xs uppercase tracking-[.11em] text-teal-800">02 / Global elements preview</span>
      </div>
    </div>}
    {announcement && <div className="bg-ink-950 text-white"><div className={`${siteWidth} relative flex min-h-11 items-center justify-center pr-14 pl-4 sm:pl-14`}>
      <button type="button" onClick={() => open(catalog)} className="min-h-11 rounded-sm py-1.5 text-center font-mono text-sm hover:text-teal-400">Free Catalog Health Check — <span className="text-teal-400">{diagnosticRuleCodes[0].length} catalog checks →</span></button>
      <button type="button" aria-label="Dismiss announcement" className={`${iconButton} absolute right-1 top-1/2 -translate-y-1/2 hover:bg-white/10 sm:right-5`} onClick={() => { setAnnouncement(false); document.getElementById('site-logo')?.focus() }}><Icon name="close" size={16}/></button>
    </div></div>}
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-line bg-white" onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu('') }}>
      <div className={`${siteWidth} flex min-h-[72px] items-center justify-between gap-2`}>
        <a id="site-logo" href={shellPreview ? '#site-shell' : '#/'} onClick={() => { setMenu(''); window.scrollTo(0,0) }} aria-label="eDatix home" className="shrink-0 rounded-md"><Brand/></a>
        <nav aria-label="Website primary navigation" className="hidden items-center gap-0.5 min-[1120px]:flex">
          {desktopNav.map(item => 'id' in item ? <div key={item.id} className="contents">
            <button type="button" id={`nav-${item.id}`} aria-expanded={menu === item.id} aria-controls={menu === item.id ? 'site-mega-panel' : undefined} className={`${focusLink} gap-1.5 ${menu === item.id ? 'bg-teal-50 text-teal-800' : ''}`} onClick={() => setMenu(menu === item.id ? '' : item.id)}>{item.label}<span className={menu === item.id ? 'rotate-180' : ''}><Icon name="chevron" size={14}/></span></button>
            {group?.id === item.id && <div id="site-mega-panel" className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-80px)] overflow-auto border-y border-line bg-white shadow-[0_20px_36px_#1a1a191c]">
              <div className={`${siteWidth} grid grid-cols-[1fr_252px] gap-5 py-5 xl:grid-cols-[1fr_292px]`}>
                <div><div className={`${eyebrow} mb-2 px-3`}>{group.label}</div><ul className={`grid gap-1 ${group.id === 'services' ? 'grid-cols-2' : 'grid-cols-3'}`}>{renderMenuItems(group.links)}</ul><button type="button" onClick={() => open(group.hub)} className={`${focusLink} mt-2 text-teal-800`}>{group.hub.name}<Icon name="arrow" size={15}/></button></div>
                {group.id === 'checks' ? <div className="flex flex-col items-start justify-center rounded-xl bg-teal-50 p-4"><div className="flex w-full items-center gap-2"><div className="w-31 shrink-0 rounded-lg bg-ink-950"><Score value={64} compact/></div><div className="font-display text-lg leading-tight font-bold">See what’s in a report.</div></div><button type="button" onClick={() => open(sampleReport)} className={`${focusLink} mt-2 text-teal-800`}>See a sample report <Icon name="arrow" size={15}/></button></div> : <MenuArtwork groupId={group.id} open={open}/>}
              </div>
            </div>}
          </div> : <button key={item.path} type="button" className={focusLink} onClick={() => open(item)}>{item.name}</button>)}
        </nav>
        <div className="hidden items-center gap-1 min-[1120px]:flex xl:gap-2">
          <button type="button" className={`${focusLink} whitespace-nowrap`} onClick={() => open(walkthrough)}>Book a walkthrough</button>{cta()}
        </div>
        <div className="flex items-center gap-1.5 min-[1120px]:hidden">
          {cta('Free check')}
          <button ref={mobileButton} type="button" className={iconButton} aria-label="Open website menu" aria-expanded={mobileOpen} aria-controls="site-mobile-menu" onClick={() => { setMobileGroup(''); mobileRef.current?.showModal(); setMobileOpen(true) }}><Icon name="menu" size={23}/></button>
        </div>
      </div>
    </header>
    <dialog ref={mobileRef} id="site-mobile-menu" aria-label="Website menu" onClose={() => setMobileOpen(false)} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink-900 backdrop:bg-ink-950/60">
      <div className="flex min-h-[72px] items-center justify-between gap-2 border-b border-line px-4"><Brand/><button type="button" autoFocus aria-label="Close website menu" className={iconButton} onClick={() => mobileRef.current?.close()}><Icon name="close"/></button></div>
      <nav aria-label="Mobile website navigation" className="px-4 py-3">
        {desktopNav.map(item => 'id' in item ? <div key={item.id} className="border-b border-line"><button type="button" aria-expanded={mobileGroup === item.id} aria-controls={`mobile-${item.id}`} className="flex min-h-12 w-full items-center justify-between rounded-md px-2 text-left font-semibold" onClick={() => setMobileGroup(mobileGroup === item.id ? '' : item.id)}>{item.label}<span className={mobileGroup === item.id ? 'rotate-180' : ''}><Icon name="chevron" size={16}/></span></button><div id={`mobile-${item.id}`} hidden={mobileGroup !== item.id} className="pb-2 pl-2"><ul>{renderMenuItems([...item.links, ...(item.id === 'checks' ? [sampleReport] : []), ...(item.id !== 'resources' ? [item.hub] : [])])}</ul>{mobileGroup === item.id && item.id !== 'checks' && <div className="my-2 max-w-xs"><MenuArtwork groupId={item.id} open={open}/></div>}</div></div> : <button key={item.path} type="button" className="block min-h-12 w-full rounded-md border-b border-line px-2 text-left font-semibold" onClick={() => open(item)}>{item.name}</button>)}
        <div className="mt-4 flex flex-wrap gap-2">{cta()}<button type="button" className={secondary} onClick={() => open(walkthrough)}>Book a walkthrough</button></div>
      </nav>
    </dialog>
    <main ref={mainRef} tabIndex={-1}>
      {shellPreview ? <section className={`${siteWidth} py-8 sm:py-12`}>
        <div className="grid overflow-hidden rounded-[20px] border border-line bg-white md:grid-cols-[1fr_.9fr]">
          <div className="p-6 sm:p-10">
            <div className={eyebrow}>Section 03 / Website shell</div>
            <h1 className="mt-3 font-display text-[40px] leading-[1.04] font-bold tracking-[-.06em] sm:text-[56px]">Global elements<span className="text-teal-700">.</span></h1>
            <p className="mt-4 max-w-[43ch] text-base leading-relaxed text-slate-500">The shared navigation and conversion components for the eDatix website. Open a menu above or test a call to action below.</p>
            <a href="#cta-preview" onClick={e => { e.preventDefault(); bandRef.current?.scrollIntoView(); bandRef.current?.focus({ preventScroll: true }) }} className={`${focusLink} mt-4 text-teal-800`}>Jump to the CTA band <span className="rotate-90"><Icon name="arrow" size={16}/></span></a>
          </div>
          <div className="relative isolate flex items-center border-t border-[#39483E] bg-ink-950 p-6 text-white sm:p-8 md:border-t-0 md:border-l">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_85%_20%,#194132,transparent_70%)] bg-size-[28px_28px,28px_28px,100%_100%]"/>
            <div className="w-full">
              <div className="mb-3 font-mono text-xs tracking-[.12em] text-teal-400">GLOBAL COMPONENTS</div>
              {[['01', 'Announcement & header', 'Dismissible / sticky'], ['02', 'Navigation', 'Desktop / mobile'], ['03', 'CTA band & sticky check', 'Shared'], ['04', 'Footer & newsletter', 'Shared']].map(([n, name, note]) => <div key={n} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#4B6558] py-3 text-sm"><span className="font-mono text-xs text-teal-400">{n}</span><span className="flex-1 font-medium">{name}</span><span className="text-sm text-[#D5DCD6]">{note}</span></div>)}
            </div>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[['grid', 'Five free checks', 'Try the routes and email-report intake.', catalog], ['box', 'Seven managed services', 'See how owners find the work they need.', groups[1].hub], ['layout', 'Tires & Wheels flagship', 'See how the specialty stays discoverable.', industries[0]]].map(([icon, title, copy, item]) => <button key={String(title)} type="button" onClick={() => open(item as Destination)} className={`${panel} flex min-h-24 items-center gap-3 px-4 py-3 text-left hover:border-teal-700 hover:bg-teal-50`}><span className="text-teal-700"><Icon name={String(icon)}/></span><span className="flex-1"><span className="block text-sm font-semibold">{title as string}</span><span className="block text-sm text-slate-500">{copy as string}</span></span><Icon name="arrow" size={16}/></button>)}
        </div>
      </section> : <WebsitePage key={`${view}?${query}`} view={view} params={new URLSearchParams(query)} open={open} confirmation={confirmation} onCheck={(name, email) => { setConfirmation({ name, email }); open(thankYou) }}/>}
      <section id="cta-preview" ref={bandRef} tabIndex={-1} aria-label="Final call to action" className="relative isolate scroll-mt-20 overflow-hidden bg-ink-950 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_78%_45%,#184334,transparent_60%)] bg-size-[32px_32px,32px_32px,100%_100%]"/>
        <div className={`${siteWidth} grid items-center gap-7 py-[72px] md:grid-cols-[1.3fr_.7fr] lg:py-24`}>
          <div><p className="font-mono text-xs tracking-[.12em] text-teal-400">FREE · NO CALL NEEDED</p><h2 className="mt-3 max-w-[18ch] font-display text-[32px] leading-tight font-bold tracking-[-.045em] sm:text-[44px]">Find out what your product data is costing you.</h2><p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#D5DCD6]">Run any of our five free checks. Get a scored report by email. Fix it yourself — or let our team fix it for you.</p><div className="mt-6 flex flex-wrap gap-2">{cta()}<button type="button" onClick={() => open(walkthrough)} className="inline-flex min-h-11 items-center rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10">Book a walkthrough</button></div></div>
          <div className="w-full max-w-64 justify-self-center rounded-xl border border-[#4B6558] bg-[#202822] p-3"><Score value={clean ? 91 : 54}/><p className="pb-1 text-center font-mono text-xs tracking-[.1em] text-teal-400">54 → 91 · SAMPLE SCORE</p></div>
        </div>
      </section>
    </main>
    <footer className={`bg-ink-900 text-white ${!barDismissed && !anchorCheck ? 'pb-32 sm:pb-20' : ''}`}>
      <div className={`${siteWidth} pt-10`}>
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1.25fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1"><Brand light/><p className="mt-2 max-w-[20ch] text-sm text-[#E0E4E0]">Product data operations for ecommerce stores.</p><a href="mailto:info@edatix.com" className="inline-flex min-h-11 items-center gap-2 text-sm text-teal-400"><Icon name="mail" size={16}/>info@edatix.com</a><p className="text-sm text-[#E0E4E0]">US business hours · Mon–Fri</p></div>
          {[[ 'Free Checks', [...checkLinks, sampleReport]], ['Services', services], ['Industries', [...industries, { name: 'Platforms', path: '/platforms/' }]], ['Company', company]].map(([label, items]) => <div key={String(label)}><h2 className="mb-1 font-display text-lg font-bold">{label as string}</h2><ul>{textLinks(items as Destination[])}</ul></div>)}
        </div>
        <div id="data-health-brief" tabIndex={-1} className="mt-6 grid gap-3 border-y border-[#626861] py-5 sm:grid-cols-2 sm:items-center">
          <div><h2 className="font-display text-xl font-bold">The Data Health Brief</h2><p className="mt-1 text-sm text-[#E0E4E0]">One practical catalog fix every two weeks.</p></div>
          <form className="grid gap-2" aria-describedby={shellPreview ? undefined : 'make-review-notice'} onSubmit={e => { e.preventDefault(); setSubscribed(true) }}><div className="flex flex-wrap gap-2"><input className="min-h-11 min-w-0 flex-1 rounded-md border border-[#818C83] bg-ink-950 px-3 text-sm text-white placeholder:text-[#C6CEC8]" type="email" aria-label="Newsletter email" placeholder="Work email" required onChange={() => setSubscribed(false)}/><button type="submit" className="min-h-11 rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10">Subscribe</button></div>{subscribed && <p role="status" className="text-sm text-teal-400">No subscription was created on this review site.</p>}</form>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 py-2 text-sm text-[#E0E4E0]"><span className="py-2">© {new Date().getFullYear()} eDatix</span>{[['Privacy','/privacy/'],['Terms','/terms/'],['Data Handling','/data-handling/']].map(([name,path]) => <button type="button" key={path} className="min-h-11 rounded-md hover:text-teal-400" onClick={() => open({name,path})}>{name}</button>)}<button type="button" className="min-h-11 rounded-md text-left text-sm text-teal-400 lg:ml-auto" onClick={() => open(dataStandard)}>Explore the eDatix Data Health Standard</button></div>
      </div>
    </footer>
    {showBar && !barDismissed && !isCheck && !anchorCheck && !mobileOpen && <aside aria-label="Sticky Catalog Health Check" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#4B6558] bg-ink-950 text-white shadow-[0_-8px_30px_#0003]"><div className={`${siteWidth} grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 py-2 sm:flex sm:gap-3`}><p className="text-sm font-semibold sm:mr-auto">How healthy is your catalog?</p><form className="col-span-2 row-start-2 flex min-w-0 gap-2 sm:w-auto" onSubmit={e => { e.preventDefault(); open(catalog, normalizeStore(String(new FormData(e.currentTarget).get('site') || ''))) }}><input name="site" aria-label="Your store domain" placeholder="yourstore.com" className="min-h-11 w-full min-w-0 rounded-md border border-[#818C83] bg-ink-900 px-3 text-sm placeholder:text-[#C6CEC8] sm:w-52"/><button type="submit" className={`${primary} shrink-0`}>Check it free</button></form><button type="button" aria-label="Dismiss sticky check bar" className={`${iconButton} col-start-2 row-start-1 hover:bg-white/10`} onClick={() => { setBarDismissed(true); document.getElementById('site-logo')?.focus({ preventScroll: true }) }}><Icon name="close" size={17}/></button></div></aside>}
    <dialog ref={destRef} aria-labelledby="destination-title" onClose={() => { setDest(null); (dialogReturn.current?.isConnected ? dialogReturn.current : document.getElementById('site-logo'))?.focus({ preventScroll: true }) }} className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-[520px] rounded-xl border border-line bg-white p-0 text-ink-900 shadow-xl backdrop:bg-ink-950/65">
      {dest && <div className="p-5 sm:p-7"><div className="flex items-center justify-between gap-2"><p className={eyebrow}>Website shell / {isCheck ? 'Check preview' : 'Destination preview'}</p><button type="button" autoFocus aria-label="Close destination preview" className={iconButton} onClick={() => destRef.current?.close()}><Icon name="close"/></button></div><h2 id="destination-title" className="font-display text-[30px] leading-tight font-bold tracking-[-.04em]">{dest.name}</h2><p className="mt-1 break-all font-mono text-xs text-slate-500">{dest.path}</p>
      {isCheck && !submitted ? <form className="mt-4 grid gap-3" onSubmit={e => { e.preventDefault(); setSubmitted(true) }}><p className="text-sm text-slate-500">The production check is automated, and the report is delivered by email.</p><label className="grid gap-1 text-sm font-semibold">Store URL<input type="url" value={store} onChange={e => setStore(e.target.value)} placeholder="https://yourstore.com" required className={inputClass}/></label><label className="grid gap-1 text-sm font-semibold">Work email<input type="email" required placeholder="you@yourstore.com" className={inputClass}/></label><button type="submit" className={`${primary} justify-self-start`}>Preview submission <Icon name="arrow" size={16}/></button></form>
      : isCheck ? <p role="status" className="mt-4 rounded-lg bg-teal-50 p-3 text-sm text-teal-800">Preview complete. No check was run and no email was sent.</p>
      : dest.path === sampleReport.path ? <div className="mt-4"><Report value={64}/></div>
      : <p className="mt-4 text-sm text-slate-500">{dest.detail ? `${dest.detail} ` : ''}This preview shows where the link will lead. The destination isn’t live in this phase.</p>}
      </div>}
    </dialog>
  </div>
}

type OpenPage = (item: Destination, url?: string) => void
const pageH1 = 'font-display text-[40px] leading-[1.02] font-bold tracking-[-.055em] sm:text-[54px] xl:text-[64px]'
const pageH2 = 'font-display text-[30px] leading-[1.08] font-bold tracking-[-.045em] sm:text-[44px]'
const lead = 'text-base leading-relaxed sm:text-lg'
const normalizeStore = (value: string) => {
  const trimmed = value.trim()
  return trimmed && !trimmed.includes('://') ? `https://${trimmed}` : trimmed
}
const issues = [
  ['412', 'Products missing attributes', 'Fill missing filter fields'],
  ['96', 'Variants with inconsistent sizes', 'Standardize size values'],
  ['38', 'Live products at zero stock', 'Align storefront availability'],
]
const homeFaq = [
  ['What is a Catalog Health Check?', 'A read-only review of product information, with a score and a ranked list of issues to address.'],
  ['Is the check really free?', 'Yes. You don’t need a card or a sales call to request the check.'],
  ['Which platforms do you work with?', 'We work with Shopify, WooCommerce, BigCommerce, Magento and marketplace catalogs.'],
  ['Do you need access to my store?', 'The check uses public product pages and, optionally, a product CSV. No store login is needed for the check.'],
  ['How is service pricing decided?', 'We quote based on catalog size, sales channels, and the scope of work.'],
  ['How fast can you start?', 'We confirm the start date after reviewing your data sources and scope.'],
]
const platformNames = ['Shopify', 'WooCommerce', 'BigCommerce', 'Magento', 'Amazon', 'eBay Motors', 'Walmart', 'Google Merchant Center']
const toolLinks = [['Fitment chatbot', 'Look up compatibility by vehicle.', 'fitment-chatbot'], ['Wheel visualizer', 'Preview how a wheel looks on a vehicle.', 'wheel-visualizer']]

function PageSection({ label, title, intro, className = '', children }: { label: string; title: string; intro?: string; className?: string; children: ReactNode }) {
  const neutral = className === '' || className === 'bg-white'
  const cardFeedback = neutral ? '[&_[data-page-card]]:transition-[background-color,border-color,box-shadow,translate] [&_[data-page-card]]:duration-200 hover:[&_[data-page-card]:hover]:border-[#83B6A5] hover:[&_[data-page-card]:hover]:bg-[#F0FAF6] hover:[&_[data-page-card]:hover]:shadow-md motion-safe:hover:[&_[data-page-card]:hover]:-translate-y-0.5 [&_[data-page-card]:is(:focus-visible,:has(:focus-visible))]:border-[#83B6A5] [&_[data-page-card]:is(:focus-visible,:has(:focus-visible))]:bg-[#F0FAF6]' : ''
  return <section className={className}><div className={`${siteWidth} py-[72px] lg:py-24`}><div className={eyebrow}>{label}</div><h2 className={`${pageH2} mt-3 max-w-[26ch]`}>{title}</h2>{intro && <p className={`${lead} mt-4 max-w-[65ch] text-slate-500`}>{intro}</p>}<div className={`mt-7 sm:mt-9 ${cardFeedback}`}>{children}</div></div></section>
}

function TileGrid({ items, columns = 'sm:grid-cols-2 lg:grid-cols-4' }: { items: string[][]; columns?: string }) {
  return <div className={`grid gap-3 ${columns}`}>{items.map(([label, detail], i) => <article key={label} data-page-card="" className={`${panel} p-5`}><span className={eyebrow}>{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-display text-xl font-bold">{label}</h3>{detail && <p className="mt-2 text-sm leading-relaxed text-slate-500">{detail}</p>}</article>)}</div>
}

function Faq({ items }: { items: string[][] }) {
  return <PageSection label="FAQ" title="Good to know." className="bg-white"><div className="max-w-3xl divide-y divide-line border-y border-line">{items.map(([q, a]) => <details key={q} className="group"><summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-semibold">{q}<span className="shrink-0 text-teal-700 group-open:rotate-45"><Icon name="plus"/></span></summary><p className="pb-4 text-base text-slate-500">{a}</p></details>)}</div></PageSection>
}

function PlatformRow({ extras = [] }: { extras?: string[] }) {
  return <ul className="flex flex-wrap gap-2">{[...platformNames, ...extras].map(name => <li key={name} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-500">{name}</li>)}</ul>
}

function PageAction({ item, open, children, kind = primary }: { item: Destination; open: OpenPage; children: ReactNode; kind?: string }) {
  return <button type="button" className={kind} onClick={() => open(item)}>{children}<Icon name="arrow" size={16}/></button>
}

function Report({ value = 62 }: { value?: number }) {
  return <article className="relative isolate overflow-hidden rounded-[20px] border border-[#46544B] bg-ink-950 text-white shadow-[0_16px_40px_#1a1a1926]">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_75%_10%,#204537,transparent_70%)] bg-size-[24px_24px,24px_24px,100%_100%]"/>
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-[#46544B] px-4 py-3 font-mono text-xs tracking-wider sm:px-5"><span>CATALOG HEALTH REPORT</span><span className="text-teal-400">● ILLUSTRATIVE</span></div>
    <div className="grid items-center gap-3 p-4 sm:grid-cols-[auto_1fr] sm:p-5"><Score value={value} compact/><ul className="grid gap-2">{issues.map(([count, label, fix], i) => <li key={label} className="flex items-start gap-2 rounded-md border border-[#46544B] bg-[#222A25] px-2.5 py-2.5"><span className={`min-w-8 font-mono text-sm ${i === 0 ? 'text-[#FFAAAA]' : 'text-[#F2C960]'}`}>{count}</span><span className="text-sm leading-tight">{label}<span className="mt-1 block text-sm text-[#C6CEC8]">{fix}</span></span></li>)}</ul></div>
    <p className="border-t border-[#46544B] px-4 py-3 font-mono text-xs text-[#D5DCD6] sm:px-5">NORTHLINE OUTFITTERS · SAMPLE DATA ONLY</p>
  </article>
}

function Compare() {
  return <div className="grid gap-3 md:grid-cols-2">{[false,true].map(after => <article key={String(after)} className="rounded-xl border border-[#4B6558] bg-[#222A25] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-xl font-bold">{after ? 'After cleanup' : 'Before cleanup'}</h3><span className={`font-mono text-lg ${after ? 'text-teal-400' : 'text-[#F2C960]'}`}>{after ? '91' : '54'} / 100</span></div><ul className="mt-3 divide-y divide-[#4B6558] border-t border-[#4B6558]">{rows.map(([sku,name,issue,fix]) => <li key={sku} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5 text-sm"><span>{name}<span className="ml-2 font-mono text-xs text-[#D5DCD6]">{sku}</span></span><span className={after ? 'text-teal-400' : 'text-[#F2C960]'}>{after ? fix : issue}</span></li>)}</ul></article>)}</div>
}

function CheckTiles({ open, exclude }: { open: OpenPage; exclude?: Destination }) {
  return <div className={`grid gap-3 ${exclude ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>{checkLinks.filter(item => item !== exclude).map(item => {
    const featured = !exclude && item === catalog
    return <article key={item.path} className={`flex flex-col items-start rounded-xl border p-5 ${featured ? 'border-[#4B6558] bg-ink-950 text-white sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-6' : 'border-line bg-white'}`}><span className={featured ? 'text-teal-400' : 'text-teal-700'}><Icon name={item.icon ?? 'grid'} size={22}/></span><h3 className="mt-2 font-display text-xl leading-tight font-bold">{item.name}</h3><p className={`mt-2 text-sm leading-relaxed ${featured ? 'text-[#D5DCD6]' : 'text-slate-500'}`}>{item.detail}</p>{featured && <div className="my-2 self-center"><Score value={62} compact/></div>}<PageAction item={item} open={open} kind={`${focusLink} mt-auto ${featured ? 'text-teal-400' : 'text-teal-800'}`}>Run check</PageAction></article>
  })}</div>
}

function HomePage({ open }: { open: OpenPage }) {
  return <>
    <section><div className={`${siteWidth} grid items-center gap-8 pt-14 pb-8 md:grid-cols-2 lg:gap-12 lg:pt-23 lg:pb-12`}>
      <div><p className={eyebrow}>Product data operations for ecommerce</p><h1 className={`${pageH1} mt-4`}>Your store runs on product data. <span className="text-teal-700">We keep it healthy.</span></h1><p className={`${lead} mt-5 max-w-[47ch] text-slate-500`}>eDatix is your ecommerce product data team. We check, fix, and manage catalogs, pricing, inventory, attributes, fitment, and images.</p>
        <form className="mt-6 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); open(catalog, normalizeStore(String(new FormData(e.currentTarget).get('site') || ''))) }}><input name="site" aria-label="Your store domain" placeholder="yourstore.com" className={`${inputClass} min-w-0 flex-1 basis-40`}/><button type="submit" className={primary}>Get my free Health Score <Icon name="arrow" size={16}/></button></form><p className="mt-3 font-mono text-sm text-slate-500">Free · Report by email · No call needed</p>
      </div><Report/>
    </div><div className={`${siteWidth} pb-10 md:pb-14`}><div className="border-t border-line pt-4"><PlatformRow/></div></div></section>
    <PageSection label="01 — The hidden leak" title="Bad product data doesn’t break your store. It quietly drains it." intro="Missing attributes hide products from filters. Wrong prices cut into margin. Inconsistent variants confuse buyers. Out-of-stock pages burn ad spend." className="bg-white"><TileGrid items={[['Hidden from search','Missing specs leave products out of filters.'],['Lost to returns','Incorrect fit and options mean wrong orders.'],['Margin leaks','Stale prices quietly eat into profit.'],['Wasted ad spend','Traffic lands on unavailable products.']]}/></PageSection>
    <PageSection label="02 — Free diagnostics" title="Five free checks. One clear score." intro="Pick the check that matches your biggest worry. Your emailed report ranks what to fix first." className="bg-teal-50"><CheckTiles open={open}/></PageSection>
    <PageSection label="03 — How it works" title="Check. Score. Fix. Stay healthy." className="bg-white"><TileGrid items={[['Run a free check','Start with your store address.'],['Get your scored report','Find the results in your inbox.'],['We fix it','Get help with a one-time cleanup.'],['Stay healthy','Keep product data current with ongoing management.']]}/></PageSection>
    <section className="bg-ink-950 text-white"><div className={`${siteWidth} py-[72px] lg:py-24`}><p className="font-mono text-xs uppercase tracking-widest text-teal-400">04 — Client results / Regional tire retailer</p><h2 className={`${pageH2} mt-3`}>8,000 SKUs. 94% fewer data-related errors.</h2><p className="mt-3 max-w-[62ch] text-base text-[#D5DCD6]">A regional retailer was dealing with stale fitment records, incorrect load indexes, and Amazon listing suppressions. eDatix audited the catalog, corrected the feed at the source, and set up ongoing monitoring.</p><a className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10" href="#/results/">Explore eDatix client results <Icon name="arrow" size={16}/></a></div></section>
    <PageSection label="05 — What we run for you" title="Done-for-you product data operations." intro="You run the business. We run the data behind it, on your platform." className="bg-white"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.map((item, i) => <article key={item.path} data-page-card="" className={`${panel} flex flex-col items-start p-5 ${i === 0 ? 'border-[#B7DACD] bg-teal-50 lg:col-span-2' : ''}`}><p className={eyebrow}>{['SKU · CSV · CATEGORY','GTIN · SIZE · MATERIAL','MARGIN · MAP','SUPPLIER · STOCK','IMAGE · ALT TEXT','FEED · LISTING','API · WORKFLOW'][i]}</p><h3 className="mt-2 font-display text-xl font-bold">{item.name}</h3><p className="mt-2 mb-2 flex-1 text-sm text-slate-500">{item.detail}</p><PageAction item={item} open={open} kind={`${focusLink} text-teal-800`}>Explore service</PageAction></article>)}<article data-page-card="" className={`${panel} flex flex-col items-start p-5`}><p className={eyebrow}>Free diagnostics</p><h3 className="mt-2 font-display text-xl font-bold">Not sure where to start?</h3><p className="mt-2 mb-2 flex-1 text-sm text-slate-500">Find the biggest gaps before choosing a service.</p><PageAction item={catalog} open={open} kind={`${focusLink} text-teal-800`}>Run a free check</PageAction></article></div></PageSection>
    <PageSection label="06 — Industries" title="Deep data knowledge, by industry." intro="Every industry has its own catalog challenges. Tires & Wheels is where our expertise began."><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{industries.map(item => <article key={item.path} data-page-card="" className={`${panel} p-5 ${item.flagship ? 'border-[#B7DACD] bg-teal-50 sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}><p className={eyebrow}>{item.flagship ? 'Flagship industry' : 'Industry'}</p><h3 className="mt-2 font-display text-xl font-bold">{item.name}</h3><p className="mt-2 font-mono text-sm text-slate-500">{item.detail}</p>{item.flagship && <ul className="mt-4 flex flex-wrap gap-2 border-t border-[#B7DACD] pt-4" aria-label="Example specification fields">{['235/55R17','5×114.3','ET35','ACES / PIES'].map(spec => <li key={spec} className="rounded-md border border-[#B7DACD] bg-white px-2 py-1 font-mono text-sm text-teal-800">{spec}</li>)}</ul>}<PageAction item={item} open={open} kind={`${focusLink} mt-2 text-teal-800`}>Explore industry</PageAction></article>)}</div></PageSection>
    <PageSection label="07 — Why eDatix" title="A diagnosis and a team that can fix it." className="bg-teal-50"><TileGrid items={[['Audit apps','A tool can flag issues for your team.'],['Outsourcing firms','Extra hands can work through a task list.'],['eDatix','Start with a free diagnosis, then get specialists to fix and maintain your data if you need help.']]} columns="md:grid-cols-3"/></PageSection>
    <Faq items={homeFaq}/>
  </>
}

function CatalogCheckPage({ params, open, index, onCheck }: { params: URLSearchParams; open: OpenPage; index: number; onCheck: (name: string, email: string) => void }) {
  const check = checkLinks[index]
  const data = diagnostics[index]
  const [fileName, setFileName] = useState('')
  const [store, setStore] = useState(() => normalizeStore(params.get('store') || ''))
  const companyName = params.get('co')?.trim().slice(0, 80)
  return <>
    {params.get('src') === 'email' && companyName && <aside className="border-b border-[#B7DACD] bg-teal-50"><p className={`${siteWidth} py-3 text-sm break-words text-teal-800`}>Hi {companyName}, your {check.name}{params.get('store') ? ` for ${normalizeStore(params.get('store') || '')}` : ''} is ready to request.</p></aside>}
    <section id="check-intake" className="scroll-mt-20"><div className={`${siteWidth} grid items-center gap-8 py-14 md:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20`}><div><p className={eyebrow}>Free check / {data.code}</p><h1 className={`${pageH1} mt-4`}>{data.title}</h1><p className={`${lead} mt-4 max-w-[44ch] text-slate-500`}>{data.intro}</p><ul className="mt-5 flex flex-wrap gap-2">{[`${diagnosticRuleCodes[index].length} checks`, 'Read-only', 'Report by email'].map(label => <li key={label} className="rounded-md border border-line bg-white px-3 py-2 font-mono text-sm">{label}</li>)}</ul></div>
    <article className={`${panel} p-4 shadow-sm sm:p-6`}>
      <form className="grid gap-3" aria-describedby="make-review-notice" onSubmit={e => { e.preventDefault(); onCheck(check.name, String(new FormData(e.currentTarget).get('email') || '')) }}>
        <h2 className="font-display text-2xl font-bold">Run your free check</h2>
        <p className="text-sm text-slate-500">Start with your storefront address. No store login is needed.</p>
        <label className="grid gap-1 text-sm font-semibold">Store URL<input id="catalog-store" className={inputClass} inputMode="url" name="store" placeholder="https://yourstore.com" required value={store} onChange={e => { e.target.setCustomValidity(''); setStore(e.target.value) }} onBlur={e => setStore(normalizeStore(e.target.value))} onInvalid={e => { if (e.currentTarget.value) e.currentTarget.setCustomValidity('Enter a store domain or an HTTPS URL.') }} pattern={String.raw`(?:https?:\/\/)?[^\s\/]+\.[^\s\/]+(?:\/[^\s]*)?`}/></label>
        <label className="grid gap-1 text-sm font-semibold">Work email<input className={inputClass} name="email" type="email" required placeholder="you@yourstore.com"/></label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Platform<select className={inputClass} defaultValue=""><option value="">Select platform</option>{[...platformNames, 'Other'].map(name => <option key={name}>{name}</option>)}</select></label>
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Catalog size<select className={inputClass} defaultValue=""><option value="">Select SKU range</option>{['Under 500','500–1,999','2,000–9,999','10,000+'].map(name => <option key={name}>{name}</option>)}</select></label>
        </div>
        {data.csv && <label className="grid gap-1 rounded-md border border-dashed border-[#8D938D] p-3 text-sm font-semibold">Product CSV (optional)<input className="min-h-11 w-full min-w-0 text-sm file:mr-2 file:min-h-11 file:rounded-md file:border-0 file:bg-teal-50 file:px-2 file:text-teal-800" type="file" accept=".csv,text/csv" onChange={e => setFileName(e.target.files?.[0]?.name ?? '')}/>{fileName && <span className="break-all font-normal text-slate-500">Selected locally: {fileName}</span>}</label>}
        <button className={`${primary} w-full`} type="submit">Run my free check <Icon name="arrow" size={16}/></button><p className="text-sm text-slate-500">Read-only. We never change your store during a check.</p>
      </form>
    </article></div></section>
    <PageSection label="01 — What we check" title="The small gaps that add up." intro={data.csv ? 'Checks depend on what’s visible on your storefront or included in the optional product export.' : 'This check reviews what’s available on sampled public product pages.'} className="bg-white"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{data.rules.map((rule, i) => { const code = diagnosticRuleCodes[index][i]; return <a key={rule} href={`#/data-health-standard/?rule=${code}`} data-page-card="" className={`${panel} flex min-h-13 items-center gap-3 p-4`}><span className={eyebrow}>{code}</span><span className="flex-1 text-sm font-semibold">{rule}</span><Icon name="arrow" size={15}/></a> })}</div></PageSection>
    <PageSection label="02 — In your inbox" title="See what’s inside the report." intro="A score, the issues behind it, and a prioritized fix list. This example uses a fictional store." className="bg-teal-50"><div className="max-w-2xl">{index === 0 ? <Report value={64}/> : <SignalCard label="Example finding · illustrative" items={[[data.finding, data.fix]]}/>}</div><PageAction item={sampleReport} open={open} kind={`${focusLink} mt-3 text-teal-800`}>Open sample report</PageAction></PageSection>
    <PageSection label="03 — Why it matters" title="Better data makes products easier to buy."><TileGrid items={[['Search visibility','Complete categories and attributes help people find products.'],['Fewer avoidable returns','Consistent variants show buyers what they’re choosing.'],['Less ad waste','Correct availability routes shoppers to items they can buy.']]} columns="md:grid-cols-3"/></PageSection>
    <PageSection label="04 — What happens next" title="From findings to fixes." className="bg-white"><TileGrid items={[['Check your inbox','Review the score and priority fixes in the emailed report.'],['Talk it through, if you like','Ask a product data specialist for a walkthrough.'],['Fix it your way','Use the list yourself or get eDatix to implement it.']]} columns="md:grid-cols-3"/></PageSection>
    <PageSection label="05 — Other free checks" title="Want a closer look?" className="bg-teal-50"><CheckTiles open={open} exclude={check}/></PageSection>
    <Faq items={[index === 0 ? homeFaq[0] : ['What does this check cover?', data.intro], homeFaq[1], ['Will this change my store?', 'No. The check is read-only and doesn’t require a store login.'], ['Where do my results go?', 'Reports are delivered to the work email provided with the request.']]}/>
  </>
}

function CatalogServicePage({ open }: { open: OpenPage }) {
  return <>
    <StudioHero art="catalog-management" label="Catalog Build & Management" title="Ecommerce catalog management services." intro="Launch a new catalog, clean up an existing one, or hand off recurring supplier updates. We turn scattered product data into records your storefront can actually use." actions={<><PageAction item={catalog} open={open}>Run a free Catalog Health Check</PageAction><PageAction item={walkthrough} open={open} kind={studioSecondary}>Book a walkthrough</PageAction></>}/>
    <PageSection label="01 — When to get help" title="When the catalog starts running you." className="bg-white"><TileGrid items={[['You’re launching a store','Supplier files need to become a live product catalog.'],['Uploads happen by hand','Bulk updates take too long or are too risky.'],['Changes never make it live','Your suppliers move faster than your storefront.'],['Categories are inconsistent','Shoppers can’t browse or filter reliably.'],['Variants keep breaking','Product options and parent records don’t line up.']]} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="02 — What we do" title="From raw files to sale-ready products." className="bg-teal-50"><TileGrid items={[['Supplier data normalization','Map multiple sources to one field structure.'],['SKU and variant mapping','Set stable identifiers and parent-child relationships.'],['Taxonomy and collections','Build categories and filter-ready fields.'],['Bulk imports and validation','Test listings and verify changes after import.'],['Image and content alignment','Match product assets and descriptions to the right SKUs.'],['Ongoing catalog updates','Maintain records as supplier files and assortments change.']]} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="03 — How it runs" title="A repeatable catalog workflow." intro="Timing depends on file quality, catalog size, and destination platforms."><TileGrid items={[['Assess','Review source files and the current storefront.'],['Map','Agree on fields, rules, and a sample batch.'],['Publish','Validate and import the approved changes.'],['Maintain','Document the workflow or manage updates with us.']]}/></PageSection>
    <section className="bg-ink-950 text-white"><div className={`${siteWidth} py-[72px] lg:py-24`}><p className="font-mono text-xs uppercase tracking-widest text-teal-400">04 — Before / after · illustrative</p><h2 className={`${pageH2} mt-3`}>What changes in the records.</h2><div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-teal-400">{['01 · Supplier CSV','02 · eDatix rules','03 · Storefront'].map(name => <span key={name} className="rounded-sm border border-[#4B6558] px-2 py-1">{name}</span>)}</div><div className="mt-7"><Compare/></div></div></section>
    <PageSection label="05 — Works with" title="Keep the systems you already use." intro="We work with storefront import tools, CSV and Excel files, supplier feeds, and APIs where available." className="bg-white"><PlatformRow/></PageSection>
    <PageSection label="06 — Industry differences" title="Map fields to what shoppers need."><TileGrid items={industries.map(item => [item.name, item.detail ?? ''])} columns="sm:grid-cols-2 lg:grid-cols-3"/></PageSection>
    <PageSection label="07 — Related services" title="Start with the gap you need to close." className="bg-teal-50"><div className="flex flex-wrap gap-2"><PageAction item={catalog} open={open}>Check your catalog first</PageAction>{[services[1], services[4], services[5]].map(item => <PageAction key={item.path} item={item} open={open} kind={secondary}>{item.name}</PageAction>)}</div></PageSection>
    <Faq items={[['Can you build a catalog from scratch?', 'Yes. We can map supplier data, structure listings, and prepare the first import.'], ['Do you offer one-time cleanup?', 'Yes. We can scope a defined cleanup or manage updates on an ongoing basis.'], ['Can you handle multiple supplier files?', 'Yes. We match fields and identifiers and agree on source precedence before importing.'], homeFaq[4], homeFaq[5]]}/>
  </>
}

function TiresPage({ open }: { open: OpenPage }) {
  const [photo, setPhoto] = useState(true)
  const [matched, setMatched] = useState(false)
  const leaks = [['Fitment','A wrong-fit order can turn into a return and a freight bill.','fitment-data'], ['MAP','A stale price can put a brand policy or margin at risk.','map-pricing'], ['Freight','Wrong dimensions and classes can underquote delivery.','freight-tax'], ['Catalog','Stale supplier data can leave live listings incomplete.','']]
  return <>
    <section className="bg-ink-950 text-white"><div className={`${siteWidth} grid items-center gap-8 py-14 md:grid-cols-[1.05fr_1fr] lg:gap-13 lg:py-20`}><div><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">Flagship industry / Tires & Wheels</p><h1 className={`${pageH1} mt-4`}>Tire & wheel ecommerce data, run by people who live in fitment.</h1><p className={`${lead} mt-5 text-[#D5DCD6]`}>ACES/PIES fitment, MAP pricing, oversized freight, and daily catalog operations for tire and wheel retailers.</p><div className="mt-6 flex flex-wrap gap-2"><PageAction item={catalog} open={open}>Run a free Catalog Health Check</PageAction><a className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10" href="https://www.edatix.io/fitment-chatbot">Try the fitment chatbot <Icon name="diagonal" size={16}/></a></div></div>
    <figure className="overflow-hidden rounded-[20px] border border-[#4B6558] bg-[#202822]">{photo ? <img src={`${import.meta.env.BASE_URL}edatix-wheel.webp`} width={1250} height={833} onError={() => setPhoto(false)} alt="Black alloy wheel with mounted tire and teal edge lighting" className="aspect-[3/2] w-full object-cover"/> : <div role="img" aria-label="Illustrated wheel and fitment data" className="grid aspect-[3/2] place-items-center text-teal-400"><svg viewBox="0 0 160 160" className="w-2/5" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="80" cy="80" r="70"/><circle cx="80" cy="80" r="56"/><circle cx="80" cy="80" r="15"/>{Array.from({length: 8}, (_,i) => <path key={i} d="M80 65V24" transform={`rotate(${i*45} 80 80)`}/>)}</svg></div>}<figcaption className="flex flex-wrap gap-2 border-t border-[#4B6558] p-3 font-mono text-xs text-teal-400">{['235/55R17','5×114.3','ET35','98V','ACES / PIES','FITMENT ✓'].map(spec => <span className="rounded-sm border border-[#4B6558] px-2 py-1" key={spec}>{spec}</span>)}</figcaption></figure></div></section>
    <PageSection label="01 — The four leaks" title="Where tire and wheel data goes wrong." className="bg-white"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{leaks.map(([name, detail, slug]) => <article key={name} data-page-card="" className={`${panel} p-5`}><h3 className="font-display text-xl font-bold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">{detail}</p><PageAction item={slug ? {name, path: `${industries[0].path}${slug}/`, detail} : services[0]} open={open} kind={`${focusLink} mt-2 text-teal-800`}>Fix this leak</PageAction></article>)}</div></PageSection>
    <PageSection label="02 — Fitment example" title="Fix the match before it becomes a return." intro="Year, make, and model narrow the search. The right bolt pattern, offset, load rating, and configuration make the result useful." className="bg-teal-50"><div className={`${panel} max-w-3xl p-4 sm:p-5`}><p className={eyebrow}>Illustrative vehicle lookup</p><div className="mt-2 grid gap-2 sm:grid-cols-3">{[['Year','2021'],['Make','Subaru'],['Model','Forester']].map(([label,value]) => <div key={label} className="rounded-md border border-line bg-paper p-3"><span className="block text-sm text-slate-500">{label}</span><strong>{value}</strong></div>)}</div><p aria-live="polite" className={`mt-3 rounded-md p-3 text-sm font-semibold ${matched ? 'bg-teal-50 text-teal-800' : 'bg-[#FCEAE8] text-[#8D2929]'}`}>{matched ? 'Compatible bolt pattern: 5×114.3. Other specifications still need validation.' : 'Match flagged: the sample wheel uses a 5×100 bolt pattern.'}</p><button type="button" aria-pressed={matched} className={`${secondary} mt-3`} onClick={() => setMatched(!matched)}>{matched ? 'Show flagged match' : 'Show corrected match'}</button></div></PageSection>
    <PageSection label="03 — Tire & wheel services" title="Specialist data operations, from launch to daily updates."><TileGrid items={[['New catalog build','Prepare product data for a first launch.'],['Ongoing catalog management','Update product and supplier data as it changes.'],['Pricing & inventory','Keep price and stock aligned.'],['MAP monitoring','Flag listings against supplied brand rules.'],['Fitment data validation','Map ACES/PIES and verify compatibility fields.'],['Fitment search tools','Deploy vehicle-based lookup workflows.'],['Wheel visualizer','Connect wheel records and product imagery.'],['Freight & tax data','Manage parcel, LTL, and checkout data.']]} columns="sm:grid-cols-2 lg:grid-cols-4"/></PageSection>
    <PageSection label="04 — Free tools" title="Try the fitment experience." className="bg-white"><div className="grid gap-3 sm:grid-cols-2">{toolLinks.map(([name,detail,slug]) => <article key={slug} data-page-card="" className={`${panel} p-5`}><h3 className="font-display text-xl font-bold">{name}</h3><p className="mt-2 text-sm text-slate-500">{detail}</p><a className={`${focusLink} mt-2 text-teal-800`} href={`https://www.edatix.io/${slug}`}>Open live tool <Icon name="diagonal" size={16}/></a></article>)}</div></PageSection>
    <PageSection label="05 — Results" title="94% fewer data-related errors for a regional tire retailer." intro="eDatix audited an 8,000-SKU catalog, corrected supplier feed records, and set up ongoing monitoring." className="bg-teal-50"><PageAction item={caseStudy} open={open} kind={secondary}>Read the retailer case study</PageAction></PageSection>
    <PageSection label="06 — Channels" title="From your store to your marketplaces."><PlatformRow/></PageSection>
    <Faq items={[['What are ACES and PIES?', 'ACES describes vehicle application and fitment. PIES describes product information and attributes.'], ['How do you validate fitment?', 'We reconcile vehicle applications and key specifications against the available source data, then flag exceptions for review.'], ['Do you handle MAP?', 'Yes. We can monitor listings against brand rules that you supply.'], ['Can you handle oversized freight?', 'We can help clean up and maintain dimensions, class, and other data used for freight calculations.'], ['Can you build a catalog before launch?', 'Yes. We can normalize supplier files and build listings before the store goes live.'], ['Do you support marketplaces?', 'Yes. We can help prepare structured listings and feeds for supported channels.'], ['Can you deploy a fitment tool?', 'We can help connect fitment data to a vehicle-based product lookup.'], homeFaq[4]]}/>
  </>
}

const split = (list: string) => list.split('|')

function SignalCard({ label, items }: { label: string; items: (readonly [string, string])[] }) {
  return <aside className="min-w-0 rounded-[20px] border border-[#4B6558] bg-ink-950 p-5 text-white sm:p-6"><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">{label}</p><dl className="mt-4 divide-y divide-[#4B6558] border-y border-[#4B6558]">{items.map(([name, detail]) => <div key={`${name}:${detail}`} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4"><dt className="text-sm font-semibold">{name}</dt><dd className="font-mono text-sm leading-relaxed wrap-anywhere text-[#D5DCD6]">{detail}</dd></div>)}</dl></aside>
}

function PageHero({ label, title, intro, actions, children }: { label: string; title: string; intro: string; actions?: ReactNode; children?: ReactNode }) {
  return <section className="border-b border-line"><div className={`${siteWidth} grid items-center gap-7 py-14 lg:gap-15 lg:py-20 ${children ? 'md:grid-cols-[1.15fr_1fr]' : ''}`}><div><p className={eyebrow}>{label}</p><h1 className={`${pageH1} mt-4 max-w-[19ch]`}>{title}</h1><p className={`${lead} mt-5 max-w-[58ch] text-slate-500`}>{intro}</p>{actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}</div>{children}</div></section>
}

const studioSecondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white px-4 py-2 text-sm font-semibold text-white hover:bg-white/10'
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

const menuArt: Record<string, { src: string; kicker: string; title: string; cta: string; target: Destination }> = {
  services: { src: `${import.meta.env.BASE_URL}edatix-heroes/mobile/services.webp`, kicker: 'Managed product data', title: 'From source files to storefront.', cta: 'Explore services', target: groups[1].hub },
  industries: { src: `${import.meta.env.BASE_URL}edatix-wheel.webp`, kicker: 'Flagship industry', title: 'Built on tire and wheel expertise.', cta: 'Explore Tires & Wheels', target: industries[0] },
  platforms: { src: `${import.meta.env.BASE_URL}edatix-heroes/mobile/platforms.webp`, kicker: 'Storefronts & marketplaces', title: 'Work where your data lives.', cta: 'Explore platforms', target: groups[3].hub },
  resources: { src: `${import.meta.env.BASE_URL}edatix-heroes/mobile/wheel-visualizer.webp`, kicker: 'Featured resource', title: 'See fitment data in action.', cta: 'Explore the wheel visualizer', target: { name: 'Wheel visualizer', path: '/industries/tires-wheels/wheel-visualizer/' } },
}

function MenuArtwork({ groupId, open }: { groupId: string; open: OpenPage }) {
  const [failed, setFailed] = useState(false)
  const art = menuArt[groupId]
  if (!art) return null
  return <aside data-menu-art={groupId} className="self-start overflow-hidden rounded-xl border border-[#4B6558] bg-ink-950 text-white">
    <div className="aspect-[2/1] overflow-hidden bg-[radial-gradient(ellipse_at_center,#245444,#1a1a19)]">
      {failed ? <div aria-hidden="true" className="grid h-full place-items-center text-teal-400"><Icon name="grid" size={34}/></div> : <img alt="" src={art.src} width={800} height={533} className="h-full w-full object-cover" onError={() => setFailed(true)}/>}
    </div>
    <div className="border-t border-[#4B6558] px-4 pt-3 pb-2">
      <p className="font-mono text-xs font-medium tracking-wide text-teal-400 uppercase">{art.kicker}</p>
      <p className="mt-1 font-display text-lg leading-tight font-bold">{art.title}</p>
      <button type="button" onClick={() => open(art.target)} className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-left text-sm font-semibold text-amber-500 hover:underline">{art.cta}<Icon name="arrow" size={15}/></button>
    </div>
  </aside>
}

function StudioHero({ art, label, title, intro, actions }: { art: string; label: string; title: string; intro: string; actions?: ReactNode }) {
  const [missing, setMissing] = useState<string | null>(null)
  const [description, specs] = studioArt[art] ?? studioArt.services
  return <section data-studio-hero="" className="bg-ink-950 bg-[radial-gradient(ellipse_at_85%_52%,#163329,transparent_66%)] text-white">
    <div className={`${siteWidth} grid items-center gap-8 py-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-13 lg:py-20`}>
      <div><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">{label}</p><h1 className={`${pageH1} mt-4 max-w-[19ch]`}>{title}</h1><p className={`${lead} mt-5 max-w-[58ch] text-[#D5DCD6]`}>{intro}</p>{actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}</div>
      <figure className="min-w-0 overflow-hidden rounded-[20px] border border-[#4B6558] bg-[#202822]">
        {missing === art ? <div className="grid aspect-[3/2] place-content-center justify-items-center gap-3 bg-[radial-gradient(ellipse_at_center,#245444,#121A16)] px-5 text-center text-teal-400"><Icon name="grid" size={40}/><span className="text-sm text-white">{label}</span></div> : <img src={`${import.meta.env.BASE_URL}edatix-heroes/${art}.webp`} srcSet={`${import.meta.env.BASE_URL}edatix-heroes/mobile/${art}.webp 800w, ${import.meta.env.BASE_URL}edatix-heroes/${art}.webp 1600w`} sizes="(min-width: 1264px) 575px, (min-width: 768px) 48vw, 92vw" alt={description} width={1600} height={1067} fetchPriority="high" onError={() => setMissing(art)} className="aspect-[3/2] w-full object-cover"/>}
        <figcaption className="flex flex-wrap gap-2 border-t border-[#4B6558] p-3 font-mono text-xs text-teal-400">{specs.split('|').map(spec => <span key={spec} className="rounded-sm border border-[#4B6558] px-2 py-1">{spec}</span>)}</figcaption>
      </figure>
    </div>
  </section>
}

function LinkGrid({ items, open }: { items: Destination[]; open: OpenPage }) {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <article key={item.path} data-page-card="" className={`${panel} flex flex-col p-5 ${item.flagship ? 'border-[#B7DACD]' : ''}`}><div className={eyebrow}>{item.flagship ? 'Flagship industry' : item.path.split('/')[1]?.replaceAll('-', ' ') || 'eDatix'}</div><h3 className="mt-2 font-display text-xl font-bold">{item.name}</h3>{item.detail && <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.detail}</p>}<a className={`${focusLink} mt-3 self-start text-teal-800`} href={`#${item.path}`} onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); open(item) } }} aria-label={`Explore ${item.name}`}>Explore <Icon name="arrow" size={16}/></a></article>)}</div>
}

function DirectoryPage({ index, open }: { index: number; open: OpenPage }) {
  const group = groups[index]
  const copy = [
    ['Free ecommerce data checks for any store', 'Five ways to find catalog problems before they affect customers. Get a scored report and prioritized fixes by email.'],
    ['Ecommerce product data services, done for you', 'One team for your catalog, pricing, inventory, attributes, images, and feeds. Choose a one-time cleanup or ongoing management.'],
    ['Product data services by industry', 'The same product data team, tuned to the rules, attributes, and buying decisions in your category.'],
    ['Ecommerce platforms and marketplaces', 'Product data work that fits the way you publish, sell, and maintain a catalog across channels.'],
  ][index]
  return <>
    {index === 0 ? <PageHero label={group.label} title={copy[0]} intro={copy[1]} actions={<PageAction item={sampleReport} open={open}>See a sample report</PageAction>}>
      <SignalCard label="Your emailed report" items={[['01 / Score', 'A readable starting point'], ['02 / Findings', 'Ranked by what to address first'], ['03 / Fix plan', 'Steps you can act on']]}/>
    </PageHero> : <StudioHero art={group.id} label={group.label} title={copy[0]} intro={copy[1]} actions={<PageAction item={catalog} open={open}>Start with a free check</PageAction>}/>}
    <PageSection label={group.label} title={['Choose the check you need.', 'What we can take off your plate.', 'Find your industry.', 'Find your sales channel.'][index]} className={index === 0 ? 'bg-teal-50' : 'bg-white'}>{index === 0 ? <CheckTiles open={open}/> : <LinkGrid items={group.links} open={open}/>}</PageSection>
    {index === 1 && <PageSection label="Engagement models" title="Two ways to work with us."><TileGrid items={[['One-time cleanup', 'We audit, fix, validate, and hand back the catalog.'], ['Managed monthly', 'We maintain recurring updates and review exceptions. Both options are quoted by scope.']]} columns="sm:grid-cols-2"/></PageSection>}
    {index === 2 && <PageSection label="More than these five" title="Don’t see your industry?" intro="If your online store runs on a complex catalog, start with a check and we’ll show you the available findings."><PageAction item={catalog} open={open}>Check my store</PageAction></PageSection>}
    {index === 0 && <PageSection label="Read-only by design" title="No store login needed." intro="The checks use observable storefront data and, for selected checks, an optional product-only export."><PageAction item={trustPages[2]} open={open} kind={secondary}>See data handling</PageAction></PageSection>}
    <Faq items={index === 0 ? homeFaq.slice(0, 4) : homeFaq.slice(2)}/>
  </>
}

function DetailPage({ art, label, title, intro, pain, fields, open, checkIndex = 0, type, liveUrl, record, faq }: { art: string; label: string; title: string; intro: string; pain: string[]; fields: string[]; open: OpenPage; checkIndex?: number; type: 'service' | 'industry' | 'platform' | 'specialty'; liveUrl?: string; record?: [string, string, string]; faq?: string[][] }) {
  const check = checkLinks[checkIndex]
  const headings = { service: 'What we deliver.', industry: 'The attributes we manage.', platform: 'What we can manage here.', specialty: 'What this covers.' }
  return <>
    <StudioHero art={art} label={label} title={title} intro={intro} actions={<><PageAction item={check} open={open}>Run a free {checkIndex === 4 ? 'Stock Snapshot' : checkIndex === 2 ? 'Attribute Check' : checkIndex === 3 ? 'SEO Check' : checkIndex === 1 ? 'Pricing Check' : 'Catalog Check'}</PageAction>{liveUrl ? <a href={liveUrl} className={studioSecondary}>Open live demo <Icon name="diagonal" size={16}/></a> : <PageAction item={walkthrough} open={open} kind={studioSecondary}>Book a walkthrough</PageAction>}</>}/>
    <PageSection label="01 — Common problems" title="What usually breaks first." className="bg-white"><TileGrid items={pain.map(name => [name])}/></PageSection>
    <PageSection label="02 — Scope" title={headings[type]} className="bg-teal-50">{type === 'industry' ? <ul className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">{fields.map(field => <li key={field} className={`${panel} p-3 font-mono text-sm`}>{field}</li>)}</ul> : <TileGrid items={fields.map(name => [name])}/>}</PageSection>
    {record && <PageSection label="Product record · illustrative" title="What changes in the data." className="bg-white"><div className="max-w-3xl"><SignalCard label={`Example / ${record[0]}`} items={[['Before', record[1]], ['After', record[2]]]}/></div></PageSection>}
    <PageSection label="03 — How it runs" title="Review, agree, test, and maintain." intro="We confirm the scope and access first, test a sample against the relevant storefront or channel, then hand back the work or maintain it with you."><TileGrid items={[['Review', 'Identify source files and current rules.'], ['Agree', 'Confirm mappings and define acceptance criteria.'], ['Test', 'Validate a representative batch before publishing.'], ['Maintain', 'Track exceptions and confirm the next update cycle.']]}/></PageSection>
    <PageSection label="04 — Related work" title="Where to go next." className="bg-white"><LinkGrid open={open} items={type === 'service' ? [check, services[0], industries[0]] : [check, services[0], services[type === 'platform' ? 5 : 1]]}/></PageSection>
    <Faq items={faq ?? [['Can I hire you for one part of my catalog?', 'Yes. We can agree a defined batch, channel, or set of product fields before work starts.'], ['Do we have to change platforms?', 'No. We start with your current platform and its available import or export workflows.'], homeFaq[3], homeFaq[4], homeFaq[5]]}/>
  </>
}

function SampleReportPage({ open }: { open: OpenPage }) {
  const findings = [...issues.map(([, title, fix]) => [title, fix]), ['Missing product images','Attach a valid primary image.'], ['Duplicate SKU identifiers','Resolve the duplicates before export.'], ['Empty categories','Map to browsable categories.'], ['Missing GTINs','Confirm exact identifiers with the source.'], ['Inconsistent units','Choose a standard unit by field.'], ['Missing brand values','Restore verified manufacturer names.'], ['Broken image links','Replace or remove unavailable assets.']]
  return <>
    <PageHero label="Sample report / Fictional catalog" title="Northline Outfitters: catalog health report" intro="See what a merchant receives: an overall score, a breakdown of the catalog issues, and the order to tackle them. All sample counts and scores are illustrative." actions={<PageAction item={catalog} open={open}>Get my free report</PageAction>}><Report value={64}/></PageHero>
    <PageSection label="01 — Breakdown" title="Five sample subscores." className="bg-white"><TileGrid columns="sm:grid-cols-2 lg:grid-cols-5" items={checkLinks.map((check, i) => [check.name, `${[62,73,54,71,60][i]} / 100 · illustrative`])}/></PageSection>
    <PageSection label="02 — Top findings" title="What to fix first." intro="Ranked example findings. A production report should show only issues that the check has evidence for."><ol className="max-w-4xl divide-y divide-line rounded-xl border border-line bg-white">{findings.map(([name, fix], i) => <li key={name} className="grid gap-1 px-4 py-3 sm:grid-cols-[2.5rem_1fr_1fr] sm:gap-3"><span className={eyebrow}>{String(i + 1).padStart(2,'0')}</span><strong className="text-sm">{name}</strong><span className="text-sm text-slate-500">{fix}</span></li>)}</ol></PageSection>
    <PageSection label="03 — Fix plan" title="Work through the issues in three passes." className="bg-teal-50"><TileGrid items={[['Restore selling accuracy', 'Correct availability and product identifiers.'], ['Normalize variants and categories', 'Make options and filters consistent.'], ['Fill content and media gaps', 'Repair image references and complete product fields.']]} columns="md:grid-cols-3"/></PageSection>
  </>
}

function Resources({ open, guides }: { open: OpenPage; guides: boolean }) {
  const [filters, setFilters] = useState({ topic: '', platform: '', industry: '' })
  const matches = guideLinks.filter((_, i) => (Object.keys(filters) as (keyof typeof filters)[]).every(key => !filters[key] || filters[key] === articles[i][key]))
  return <>
    <PageHero label="Resources" title={guides ? 'Ecommerce product data guides' : 'Practical advice for healthier catalogs'} intro="Work through common product data problems with practical guides on catalog cleanup, fitment, variants, and stock." actions={<PageAction item={glossaryIndex} open={open} kind={secondary}>Browse the glossary</PageAction>}/>
    <PageSection label="Resource library" title="Find a guide." className="bg-white">
      <div className="mb-5 grid gap-3 sm:grid-cols-3">{(Object.keys(filters) as (keyof typeof filters)[]).map(key => <label key={key} className="grid gap-1 text-sm font-semibold capitalize">{key}<select className={inputClass} value={filters[key]} onChange={e => setFilters({ ...filters, [key]: e.target.value })}><option value="">All</option>{Array.from(new Set(articles.map(article => article[key]))).map(option => <option key={option}>{option}</option>)}</select></label>)}</div>
      <p role="status" className="mb-3 text-sm text-slate-500">{matches.length} {matches.length === 1 ? 'guide' : 'guides'}</p>
      {matches.length ? <LinkGrid open={open} items={matches}/> : <button type="button" className={secondary} onClick={() => setFilters({ topic: '', platform: '', industry: '' })}>Clear filters</button>}
    </PageSection>
  </>
}

function GuidePage({ index, open }: { index: number; open: OpenPage }) {
  const article = articles[index]
  return <>
    <PageHero label={`Field guide / ${article.topic}`} title={article.title} intro={article.summary}/>
    <PageSection label="Guide" title="Step by step." className="bg-white"><div className="grid gap-6 md:grid-cols-[.7fr_1.3fr]"><nav aria-label="In this guide" data-page-card="" className={`${panel} h-fit p-4`}><p className={eyebrow}>In this guide</p><ol className="mt-2">{article.sections.map(([name], i) => <li key={name}><button type="button" onClick={() => { const el = document.getElementById(`guide-${i}`); el?.scrollIntoView(); el?.focus({ preventScroll: true }) }} className={`${focusLink} text-left text-teal-800`}>{i + 1}. {name}</button></li>)}</ol></nav><div className="grid gap-6">{article.sections.map(([name, detail], i) => <div key={name} id={`guide-${i}`} data-page-card="" tabIndex={-1} className={`${panel} scroll-mt-24 p-5`}><h3 className="font-display text-2xl font-bold">{name}</h3><p className={`${lead} mt-2 text-slate-500`}>{detail}</p>{i === 1 && <div className="mt-4"><PageAction item={checkLinks[article.check]} open={open}>Run the matching check</PageAction></div>}</div>)}<p className="text-sm text-slate-500">Prepared by the eDatix product data team.</p></div></div></PageSection>
    <PageSection label="Keep reading" title="Related guides."><LinkGrid items={guideLinks.filter((_, i) => i !== index)} open={open}/></PageSection>
  </>
}

function StandardPage({ open, requestedRule }: { open: OpenPage; requestedRule: string }) {
  const entries = standard.flatMap(([prefix, pillar, rules], group) => split(rules).map((name, i) => ({ code: `${prefix}-${String(i + 1).padStart(2, '0')}`, pillar, name, measure: split(standardMeasures[group])[i] })))
  const [filter, setFilter] = useState('')
  const [pillar, setPillar] = useState('')
  const rows = entries.filter(row => (!pillar || row.pillar === pillar) && `${row.code} ${row.name} ${row.measure}`.toLowerCase().includes(filter.trim().toLowerCase()))
  useEffect(() => {
    if (!requestedRule) return
    const frame = requestAnimationFrame(() => {
      const row = document.getElementById(`standard-${requestedRule}`)
      row?.scrollIntoView({ block: 'center' })
      row?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [requestedRule])
  return <>
    <PageHero label="Data Health Standard / Reference" title="The eDatix Data Health Standard" intro="Sixty rules across catalog, pricing, attributes, search, inventory, and media. Use the reference to see what each check looks for and which information it needs." actions={<PageAction item={catalog} open={open}>Check your catalog</PageAction>}>
      <SignalCard label="Data Health Standard" items={[['Coverage', '6 pillars · 60 reference rules'], ['Rule IDs', 'CAT · PRC · ATR · SEO · INV · MED'], ['Output','Score, findings, and next actions']]}/>
    </PageHero>
    <PageSection label="The six pillars" title="Look up a rule." className="bg-white"><div className="mb-4 grid gap-3 sm:grid-cols-2"><label className="grid gap-1 text-sm font-semibold">Search rules<input className={inputClass} type="search" value={filter} placeholder="Try CAT-01 or product title" onChange={e => setFilter(e.target.value)}/></label><label className="grid gap-1 text-sm font-semibold">Pillar<select className={inputClass} value={pillar} onChange={e => setPillar(e.target.value)}><option value="">All pillars</option>{standard.map(([code, name]) => <option key={code}>{name}</option>)}</select></label></div><p role="status" className="mb-3 text-sm text-slate-500">{rows.length} of {entries.length} rules</p><ul className="divide-y divide-line rounded-xl border border-line">{rows.map(row => <li id={`standard-${row.code}`} tabIndex={-1} key={row.code} className={`grid gap-1 p-4 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,2fr)] sm:gap-4 ${requestedRule === row.code ? 'bg-teal-50' : ''}`}><span className={eyebrow}>{row.code}</span><strong>{row.name}</strong><span className="text-slate-500">{row.measure}</span></li>)}</ul>{!rows.length && <button type="button" className={secondary} onClick={() => { setFilter(''); setPillar('') }}>Clear filters</button>}</PageSection>
    <PageSection label="How to read the score" title="The grade is a starting point." intro="Read the grade together with coverage, severity, and the affected records. If there isn’t enough evidence for a rule, mark it as not assessed rather than as a failure." className="bg-teal-50"><TileGrid columns="sm:grid-cols-2 lg:grid-cols-5" items={[['A','90–100'], ['B','80–89'], ['C','65–79'], ['D','50–64'], ['F','Under 50']]}/></PageSection>
  </>
}

function ContactPage({ open }: { open: OpenPage }) {
  return <PageHero label="Contact / Walkthrough" title="Talk to a product data specialist." intro="Tell us where your catalog is getting stuck. Email us to discuss a 20-minute walkthrough, a one-time cleanup, or ongoing managed work." actions={<><a href="mailto:info@edatix.com?subject=eDatix%20walkthrough" className={primary}>Email eDatix <Icon name="mail" size={16}/></a><PageAction item={catalog} open={open} kind={secondary}>Run a check first</PageAction></>}>
    <form className={`${panel} grid gap-3 p-5`} onSubmit={e => { e.preventDefault(); const fields = new FormData(e.currentTarget); const body = ['name','email','store','platform','message'].map(key => `${key.charAt(0).toUpperCase()}${key.slice(1)}: ${fields.get(key) || '—'}`).join('\n'); window.location.href = `mailto:info@edatix.com?subject=eDatix%20walkthrough&body=${encodeURIComponent(body)}` }}><h2 className="font-display text-2xl font-bold">Tell us about your store</h2><p className="text-sm text-slate-500">Open a draft in your email app, review it, then send when you’re ready.</p><label className="grid gap-1 text-sm font-semibold">Name<input name="name" className={inputClass} required autoComplete="name" maxLength={120}/></label><label className="grid gap-1 text-sm font-semibold">Work email<input name="email" className={inputClass} type="email" required autoComplete="email" maxLength={254}/></label><label className="grid gap-1 text-sm font-semibold">Store URL<input name="store" className={inputClass} type="url" placeholder="https://yourstore.com" maxLength={300}/></label><label className="grid gap-1 text-sm font-semibold">Platform<select name="platform" className={inputClass} defaultValue=""><option value="">Select a platform</option>{[...platformNames, 'Other'].map(name => <option key={name}>{name}</option>)}</select></label><label className="grid gap-1 text-sm font-semibold">What do you need help with?<textarea name="message" className={`${inputClass} min-h-24 py-2`} required rows={3} maxLength={1000}/></label><button type="submit" className={primary}>Open email draft <Icon name="mail" size={16}/></button></form>
  </PageHero>
}

function CompanyPage({ view, open }: { view: string; open: OpenPage }) {
  if (view === '/about') return <><PageHero label="About eDatix" title="The data team behind fast-moving ecommerce stores." intro="eDatix grew out of tire and wheel ecommerce, where a missing fitment field or stale stock file can derail a sale. We apply that same attention to detail across complex online catalogs." actions={<PageAction item={walkthrough} open={open}>Talk to the team</PageAction>}><SignalCard label="Where we started / What we do" items={[[ 'Specialty', 'Tires & Wheels' ], [ 'Work','Catalog operations and product data' ], ['Who it’s for','Stores with complex, fast-changing catalogs']]}/></PageHero><PageSection label="What guides the work" title="Measured, owned, and explained." className="bg-white"><TileGrid items={[['Measured, not guessed','Document the source of findings.'], ['Own the outcome','Test what makes it to the storefront.'], ['Plain answers','Explain what changed and what still needs attention.']]} columns="md:grid-cols-3"/></PageSection><PageSection label="Tools & platforms" title="Work where your data lives."><PlatformRow extras={['SQL Server','PostgreSQL','Python']}/></PageSection></>
  if (view === '/how-we-work') return <><PageHero label="Working with eDatix" title="How eDatix works." intro="Start with a check, agree on a scope, and hand off the work you don’t want to do in-house." actions={<PageAction item={catalog} open={open}>Start with a free check</PageAction>}/><PageSection label="Process" title="Check → scope → fix → keep healthy." className="bg-white"><TileGrid items={[['Check','Find visible product-data gaps.'], ['Scope','Confirm priorities, access, and acceptance criteria.'], ['Fix','Validate a representative batch before rollout.'], ['Keep healthy','Review exceptions and recurring updates.']]}/></PageSection><PageSection label="Engagement models" title="Choose the kind of help you need." className="bg-teal-50"><TileGrid items={[['One-time cleanup','Get a defined fix list, implementation, and a handback.'], ['Managed monthly','Hand off regular catalog updates and exception review.']] } columns="sm:grid-cols-2"/></PageSection><PageSection label="Before we start" title="What we need from you." intro="Your sales channels, a product export or supplier sample if available, the outcome you want, and the minimum access needed for the approved work. We can agree on a shared tracker and point of contact during scoping."><PageAction item={walkthrough} open={open}>Discuss the scope</PageAction></PageSection><Faq items={homeFaq.slice(3)}/></>
  const trust = trustPages.find(item => pagePath(item.path) === view)
  if (!trust) return null
  const content = view === '/privacy'
    ? [['Information you send us', 'If you email eDatix, include only the contact and store information needed for your inquiry. Don’t include customer records or login credentials.'], ['Other websites', 'External websites may have their own privacy policies. Refer to the policy of the service you choose to visit.'], ['Privacy inquiries', 'For questions about information you’ve shared with eDatix, contact info@edatix.com.']]
    : view === '/terms'
    ? [['Site examples', 'The sample report and example records are for reference. They are not a live assessment of your store.'], ['Fitment examples', 'A product visual or matching bolt pattern does not establish full compatibility. Verify fitment with a qualified source before purchase or installation.'], ['Managed services', 'For scope, pricing, and terms of paid work, contact eDatix.']]
    : [['What a check reads', 'Public product pages and, where available, an optional product-only CSV. Don’t include customer, order, payment, or login data in an export.'], ['Report delivery', 'Reports are intended for the address supplied with the check. A storefront login is not needed for a read-only review.'], ['Data inquiries', 'To ask about access, retention, or deletion before sharing files, email info@edatix.com.']]
  return <><PageHero label="Legal & trust" title={trust.name} intro="Understand what to share, what to expect from the site, and how to reach eDatix with questions."/><PageSection label="Scope" title="What this covers." className="bg-white"><TileGrid items={content} columns="sm:grid-cols-2 lg:grid-cols-3"/><a href="mailto:info@edatix.com" className={`${focusLink} mt-4 text-teal-800`}>Contact eDatix <Icon name="mail" size={16}/></a></PageSection></>
}

function WebsitePage({ view, params, open, confirmation, onCheck }: { view: string; params: URLSearchParams; open: OpenPage; confirmation: { name: string; email: string } | null; onCheck: (name: string, email: string) => void }) {
  const indexIn = (list: Destination[]) => list.findIndex(item => pagePath(item.path) === view)
  if (view === '/') return <HomePage open={open}/>
  const checkIndex = indexIn(checkLinks)
  if (checkIndex >= 0) return <CatalogCheckPage index={checkIndex} params={params} open={open} onCheck={onCheck}/>
  const serviceIndex = indexIn(services)
  if (serviceIndex === 0) return <CatalogServicePage open={open}/>
  if (serviceIndex > 0) {
    const [title, intro, pain, fields, check] = serviceDetails[serviceIndex - 1]
    return <DetailPage art={services[serviceIndex].path.split('/')[2]} type="service" label={services[serviceIndex].name} title={title} intro={intro} pain={split(pain)} fields={split(fields)} checkIndex={check} open={open}/>
  }
  const industryIndex = indexIn(industries)
  if (industryIndex === 0) return <TiresPage open={open}/>
  if (industryIndex > 0) {
    const [title, intro, pain, fields] = industryDetails[industryIndex - 1]
    const { record, faq } = industrySpecs[industryIndex - 1]
    return <DetailPage art={industries[industryIndex].path.split('/')[2]} type="industry" label={industries[industryIndex].name} title={title} intro={intro} pain={split(pain)} fields={split(fields)} record={record} faq={faq} open={open}/>
  }
  const platformIndex = indexIn(platforms)
  if (platformIndex >= 0) {
    const [title, intro, pain] = platformDetails[platformIndex]
    const { record, scope, faq } = platformSpecs[platformIndex]
    return <DetailPage art={platforms[platformIndex].path.split('/')[2]} type="platform" label={platforms[platformIndex].name} title={title} intro={intro} pain={split(pain)} fields={split(scope ?? '')} record={record} faq={faq} checkIndex={platformIndex === 7 ? 3 : 0} open={open}/>
  }
  const tireIndex = indexIn(tireLinks)
  if (tireIndex >= 0) {
    const [slug, title, intro, fields] = tireTopics[tireIndex]
    const { record, pains, scope, faq } = tireSpecs[tireIndex]
    return <DetailPage art={slug} type="specialty" label="Tires & Wheels" title={title} intro={intro} pain={split(pains ?? fields)} fields={split(scope ?? fields)} record={record} faq={faq} checkIndex={tireIndex === 1 ? 1 : 0} open={open} liveUrl={tireIndex >= 3 ? `https://www.edatix.io/${slug}` : undefined}/>
  }
  const hubIndex = indexIn(groups.slice(0, 4).map(group => group.hub))
  if (hubIndex >= 0) return <DirectoryPage index={hubIndex} open={open}/>
  if (view === '/free-checks/sample-report') return <SampleReportPage open={open}/>
  if (view === '/free-checks/thank-you') return <><PageHero label="Health Check / Next steps" title="What’s in your report?" intro="Your report is designed to show the issues found, which records are affected, and what to fix first. Reports are delivered to the work email entered with the request." actions={<><PageAction item={sampleReport} open={open}>See a sample report</PageAction><PageAction item={walkthrough} open={open} kind={secondary}>Request a walkthrough</PageAction></>}>{confirmation && <SignalCard label="Check summary" items={[[ 'Check', confirmation.name ], [ 'Work email entered', confirmation.email ]]}/>}</PageHero><PageSection label="While you wait" title="Something useful to read."><LinkGrid items={guideLinks.slice(0, 3)} open={open}/></PageSection></>
  if (view === '/resources' || view === '/resources/guides') return <Resources open={open} guides={view.endsWith('/guides')}/>
  const guideIndex = indexIn(guideLinks)
  if (guideIndex >= 0) return <GuidePage index={guideIndex} open={open}/>
  if (view === '/glossary') return <><PageHero label="Resources / Glossary" title="Product data glossary." intro="Plain-language definitions of the terms behind catalog, feed, and fitment work."/><PageSection label="Definitions" title="Browse the glossary." className="bg-white"><LinkGrid items={glossaryLinks} open={open}/></PageSection></>
  const term = indexIn(glossaryLinks)
  if (term >= 0) {
    const [,name,definition,example] = glossary[term]
    return <><PageHero label="Glossary" title={name} intro={definition} actions={<PageAction item={catalog} open={open}>Check my catalog</PageAction>}><SignalCard label="In practice" items={[[name, example]]}/></PageHero><PageSection label="Related terms" title="Keep exploring."><LinkGrid items={glossaryLinks.filter((_, i) => i !== term)} open={open}/></PageSection></>
  }
  if (view === '/data-health-standard') return <StandardPage open={open} requestedRule={params.get('rule') ?? ''}/>
  if (view === '/contact') return <ContactPage open={open}/>
  if (view === '/results') return <><PageHero label="Client results" title="94% fewer data-related errors." intro="A regional tire retailer’s 8,000-SKU catalog had accumulated incorrect specifications, stale fitment records, and suppressed listings. eDatix audited the catalog and fixed issues at the source." actions={<PageAction item={caseStudy} open={open}>Read the retailer case study</PageAction>}/><PageSection label="Case study" title="Catalog work in practice." className="bg-white"><LinkGrid items={[{...caseStudy, detail: 'An 8,000-SKU tire catalog, a three-week initial cleanup, and ongoing feed monitoring.'}]} open={open}/></PageSection></>
  if (view === pagePath(caseStudy.path)) return <><StudioHero art="regional-tire-retailer" label="Case study / Regional tire retailer" title="Cleaning up an 8,000-SKU tire catalog." intro="Years of catalog changes had left the retailer with incorrect load indexes, stale fitment, and Amazon listings being suppressed. eDatix audited the catalog, corrected the feed, and set up ongoing monitoring."/><PageSection label="Reported results" title="What changed after the cleanup." className="bg-white"><TileGrid items={[['94% fewer errors','Reduction in data-related errors.'], ['0 suppression notices','Reported over the following six months.'], ['3 weeks','Time for the initial catalog cleanup.']]} columns="md:grid-cols-3"/></PageSection><PageSection label="Related services" title="Explore the work."><LinkGrid items={[industries[0],services[0],tireLinks[0]]} open={open}/></PageSection></>
  if (findPage(view)) return <CompanyPage view={view} open={open}/>
  return <PageHero label="404" title="This page isn’t available." intro="Return to the homepage or browse the free checks." actions={<><PageAction item={home} open={open}>Back to home</PageAction><PageAction item={groups[0].hub} open={open} kind={secondary}>Browse free checks</PageAction></>}/>
}

function Foundations() {
  const [active, setActive] = useState('overview')
  const [after, setAfter] = useState(false)
  const [selectedCheck, setCheck] = useState<string | null>(null)
  const [formNote, setFormNote] = useState('')
  const [file, setFile] = useState('')
  const [copied, setCopied] = useState('')
  const [copyNote, setCopyNote] = useState('')
  function preview(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormNote('Preview complete. No check was run, no file was uploaded, and no email was sent.')
  }
  async function copyColor(name: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(name)
      setCopyNote(`${name}: ${value} copied.`)
    } catch {
      setCopyNote(`Copy unavailable. ${name}: ${value}`)
    }
  }
  return (
    <div className="min-h-screen bg-paper text-ink-900 lg:grid lg:grid-cols-[238px_minmax(0,1fr)]">
      <aside className="z-20 flex flex-col border-b border-line bg-white px-5 pt-5 lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0 lg:px-5 lg:pt-7">
        <a href="#overview" onClick={() => setActive('overview')} aria-label="eDatix design system overview" className="self-start rounded-md"><Brand /></a>
        <div className="mt-4 font-mono text-xs tracking-[.13em] text-slate-500 lg:mt-7">THE DATA LAB</div>
        <div className="mt-7 mb-2 hidden px-2 font-mono text-xs tracking-[.13em] text-slate-500 lg:block">FOUNDATIONS</div>
        <nav aria-label="Design system sections" className="mt-2 flex flex-wrap gap-1 pb-3 lg:mt-0 lg:flex-col">
          {navigation.map(([id, label, icon]) => <a key={id} href={`#${id}`} onClick={() => setActive(id)} aria-current={active === id ? 'location' : undefined} className={`flex min-h-11 items-center gap-2.5 rounded-md px-2.5 text-sm font-medium ${active === id ? 'bg-teal-50 text-teal-800' : 'text-slate-500 hover:bg-paper hover:text-ink-900'}`}><Icon name={icon} size={17}/>{label}</a>)}
        </nav>
        <div className="mt-auto hidden border-t border-line py-5 lg:block">
          <div className="flex items-center gap-2 text-sm font-semibold"><span className="size-2 rounded-full bg-teal-700"/>Design review</div>
          <p className="mt-1.5 font-mono text-xs text-slate-500">FOUNDATIONS / V1.0</p>
        </div>
      </aside>

      <main className="min-w-0 px-4 pt-4 pb-12 sm:px-8 lg:px-9 xl:px-12">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4 sm:mb-6">
            <div className="flex items-center gap-2 text-sm"><span className="text-slate-500">Workspace</span><span className="text-slate-500">/</span><span className="font-semibold">Design system</span></div>
            <div className="flex flex-wrap gap-2"><a href="#site-shell" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-3 text-sm font-semibold text-teal-800 hover:bg-teal-50">Phase 02 · Global elements <Icon name="arrow" size={16}/></a><a href="#/" className={primary}>Phase 03 · Website pages <Icon name="arrow" size={16}/></a></div>
          </div>

          <section id="overview" className="relative isolate grid scroll-mt-4 overflow-hidden rounded-[20px] bg-ink-950 px-6 py-8 text-white sm:px-9 sm:py-10 xl:grid-cols-[1.1fr_1fr] xl:items-center xl:gap-10 xl:px-11">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_84%_24%,#143b2d,transparent_65%)] bg-size-[32px_32px,32px_32px,100%_100%]"/>
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-[.12em] text-teal-400 uppercase"><span className="h-px w-6 bg-teal-400"/> eDatix / Design system</div>
              <h1 className="mt-4 font-display text-[44px] leading-[.98] font-bold tracking-[-.065em] sm:text-[64px]">The Data Lab<span className="text-teal-400">.</span></h1>
              <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-[#D5DCD6] sm:text-[19px]">A design system for ecommerce product data. Calm, exact, measured.</p>
              <a href="#color" onClick={() => setActive('color')} className={`${primary} mt-6`}>Explore the system <Icon name="arrow" size={17}/></a>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#C6CEC8]"><span>01 / ART DIRECTION</span><span aria-hidden="true" className="text-teal-400">/</span><span>02 / DESIGN SYSTEM</span></div>
            </div>
            <div className="mt-7 w-full max-w-[460px] justify-self-end rounded-xl border border-[#4B6558] bg-[#202822] shadow-[0_14px_40px_#0005] xl:mt-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4B6558] px-4 py-2.5 font-mono text-xs text-[#E2E9E4] sm:px-5">
                <span>CATALOG HEALTH SCORE</span><span className="flex items-center gap-2 text-teal-400"><span className="size-1.5 rounded-full bg-teal-400"/> SAMPLE REPORT</span>
              </div>
              <div className="px-4 pt-3 pb-3"><Score value={after ? 91 : 62}/></div>
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#4B6558] px-4 py-1 sm:px-5">
                <span className="font-mono text-xs text-[#CFDAD2]">DATA HEALTH STANDARD v1.0</span>
                <div className="flex gap-1" aria-label="Sample report state">
                  {['Before', 'After'].map((label, i) => <button key={label} type="button" aria-pressed={after === Boolean(i)} onClick={() => setAfter(Boolean(i))} className={`min-h-11 rounded-md px-2.5 text-sm ${after === Boolean(i) ? 'bg-[#39483E] text-white' : 'text-[#D5DCD6] hover:bg-[#313C34]'}`}>{label}</button>)}
                </div>
              </div>
            </div>
          </section>

          <div className="mt-9 grid items-start gap-7 xl:grid-cols-[1.12fr_1fr]">
            <section id="color" className="min-w-0 scroll-mt-5">
              <SectionHeading n="01 — Foundations" title="Color system" detail="Click a swatch to copy its hex."/>
              <div className={`${panel} grid grid-cols-2 gap-4 p-4 sm:grid-cols-4`}>
                {palette.map(([name, value, use]) => <button key={name} type="button" onClick={() => void copyColor(name, value)} className="group min-w-0 rounded-md text-left" aria-label={`Copy ${name}, ${value}`}>
                  <span className="block h-12 rounded-md border border-black/10 group-hover:ring-2 group-hover:ring-teal-700 group-hover:ring-offset-2" style={{ background: value }}/>
                  <span className="mt-2 block text-sm font-semibold">{name}</span>
                  <span className="block font-mono text-xs text-slate-500">{copied === name ? 'Copied' : value}</span>
                  <span className="mt-0.5 block text-sm text-slate-500">{use}</span>
                </button>)}
                <div className="col-span-full border-t border-line pt-3">
                  <div className={eyebrow}>Score scale only</div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {scoreColors.map(([name, value, range]) => <button key={name} type="button" onClick={() => void copyColor(name, value)} className="min-h-11 min-w-0 rounded-md text-left text-sm" aria-label={`Copy ${name}, ${value}`}><span className="mb-1 block h-1.5 rounded-full" style={{ background: value }}/>{range}<span className="block font-mono text-xs text-slate-500">{copied === name ? 'Copied' : value}</span></button>)}
                  </div>
                </div>
              </div>
              <p role="status" className="mt-1 min-h-5 text-sm text-teal-800">{copyNote}</p>
            </section>
            <section id="typography" className="min-w-0 scroll-mt-5">
              <SectionHeading n="02 — Foundations" title="Typography" detail="Three families. One hierarchy."/>
              <div className={`${panel} divide-y divide-line px-4 sm:px-5`}>
                {[['Inter Tight', 'Display / headlines', 'The Data Lab.', 'font-display text-[38px] font-bold tracking-[-.05em]'], ['Inter', 'Body / interface', 'Check. Score. Fix. Stay healthy.', 'text-lg font-medium'], ['JetBrains Mono', 'Data / labels', 'CAT-07 · SKU 48120 · 62/100', 'font-mono text-sm']].map(([font, role, sample, style]) => <div key={font} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1"><span className="text-sm font-semibold">{font}</span><span className="font-mono text-xs text-slate-500">{role}</span></div>
                  <p className={`mt-2 leading-tight ${style}`}>{sample}</p>
                </div>)}
              </div>
              <div className={`${panel} mt-3 overflow-hidden`}>
                <table className="w-full text-left text-sm"><thead className="bg-teal-50"><tr><th className="px-4 py-2">Text style</th><th className="px-3 py-2">Desktop</th><th className="px-3 py-2">Mobile</th></tr></thead><tbody className="divide-y divide-line">{[['H1',64,40],['H2',44,30],['H3',28,22],['H4',20,18],['Body large',19,17],['Body',17,16],['Small',14,14],['Eyebrow',12,12]].map(([name,d,m]) => <tr key={name}><th scope="row" className="px-4 py-1.5 font-medium">{name}</th><td className="px-3 py-1.5 font-mono">{d}px</td><td className="px-3 py-1.5 font-mono">{m}px</td></tr>)}</tbody></table>
              </div>
            </section>
          </div>

          <section id="components" className="mt-9 scroll-mt-5 border-t border-line pt-8">
            <SectionHeading n="03 — Component library" title="Core components" detail="Interactive specimens · illustrative data"/>
            <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
              <article className={`${panel} p-4 sm:p-5`}>
                <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-xl font-bold">Product data rows</h3><button type="button" aria-pressed={after} onClick={() => setAfter(!after)} className={secondary}>After cleanup</button></div>
                <ul className="mt-3 divide-y divide-line border-y border-line">{rows.map(([sku, name, issue, fix]) => <li key={sku} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-3 text-sm"><span className="font-mono text-xs text-slate-500">{sku}</span><span className="flex-1 basis-32 font-medium">{name}</span><span className={`rounded-full px-2 py-1 text-xs font-medium ${after ? 'bg-teal-50 text-teal-800' : 'bg-[#FCEAE8] text-[#8D2929]'}`}>{after ? 'OK' : issue}</span>{after && <span className="basis-full font-mono text-xs text-slate-500">{fix}</span>}</li>)}</ul>
                <div className="mt-4 rounded-lg border border-line bg-paper p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold"><span className={`size-2 rounded-full ${after ? 'bg-score-green' : 'bg-score-red'}`}/>{after ? 'Missing attributes resolved' : 'Products missing attributes'}</div>
                  <p className="mt-1 font-mono text-sm text-slate-500">{after ? '0 affected products' : '412 affected products · illustrative'}</p>
                </div>
              </article>
              <article className="rounded-xl bg-ink-950 p-4 text-white sm:p-5">
                <h3 className="font-display text-xl font-bold">Health Score ring</h3>
                <div className="mt-3 flex flex-wrap items-center justify-around gap-3"><div><Score value={38} compact/><p className="mt-1 text-center text-sm text-[#D5DCD6]">Needs attention</p></div><div><Score value={91} compact/><p className="mt-1 text-center text-sm text-[#D5DCD6]">After cleanup</p></div></div>
              </article>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <article className={`${panel} p-4 sm:p-5`}>
                <h3 className="font-display text-xl font-bold">Check cards</h3>
                <div className="mt-3 grid gap-2">{checks.map(([name, detail, icon]) => <button key={name} type="button" aria-pressed={selectedCheck === name} onClick={() => { setCheck(name); setFormNote('') }} className={`flex min-h-11 items-center gap-3 rounded-lg border p-3 text-left ${selectedCheck === name ? 'border-teal-700 bg-teal-50' : 'border-line hover:bg-paper'}`}><span className="shrink-0 text-teal-700"><Icon name={icon}/></span><span className="flex-1"><span className="block text-sm font-semibold">{name}</span><span className="block text-sm text-slate-500">{detail}</span></span><Icon name="arrow" size={16}/></button>)}</div>
              </article>
              <article className={`${panel} p-4 sm:p-5`}>
                <h3 className="font-display text-xl font-bold">Check form</h3>
                <p className="mt-1 text-sm text-slate-500">Sample flow · results delivered by email in production.</p>
                <form onSubmit={preview} className="mt-4 grid gap-3">
                  <label className="grid gap-1 text-sm font-medium">Check type<select className={inputClass} value={selectedCheck ?? checks[0][0]} onChange={e => { setCheck(e.target.value); setFormNote('') }}>{checks.map(([name]) => <option key={name}>{name}</option>)}</select></label>
                  <label className="grid gap-1 text-sm font-medium">Store URL<input className={inputClass} type="url" required placeholder="https://yourstore.com" /></label>
                  <label className="grid gap-1 text-sm font-medium">Work email<input className={inputClass} type="email" required placeholder="you@yourstore.com" /></label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid min-w-0 gap-1 text-sm font-medium">Platform<select className={inputClass} defaultValue=""><option value="" disabled>Select a platform</option>{['Shopify', 'WooCommerce', 'BigCommerce', 'Magento', 'Other'].map(name => <option key={name}>{name}</option>)}</select></label>
                    <label className="grid min-w-0 gap-1 text-sm font-medium">Catalog size<select className={inputClass} defaultValue=""><option value="" disabled>Select a range</option>{['Under 500 SKUs', '500–1,999 SKUs', '2,000–9,999 SKUs', '10,000+ SKUs'].map(size => <option key={size}>{size}</option>)}</select></label>
                  </div>
                  <label className="grid min-h-11 gap-1 rounded-md border border-dashed border-[#8D938D] p-3 text-sm font-medium">Optional product CSV<input className="min-h-11 w-full text-sm file:mr-2 file:min-h-11 file:rounded-md file:border-0 file:bg-teal-50 file:px-2 file:text-teal-800" type="file" accept=".csv,text/csv" onChange={e => setFile(e.target.files?.[0]?.name ?? '')}/>{file && <span className="break-all font-normal text-slate-500">Selected for preview: {file}</span>}</label>
                  <button className={`${primary} justify-self-start`} type="submit">Preview submission <Icon name="arrow" size={16}/></button>
                  <p role="status" className="text-sm text-teal-800">{formNote}</p>
                </form>
              </article>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <article className={`${panel} p-4 sm:p-5`}><h3 className="font-display text-xl font-bold">Platform badges & industry tile</h3><ul className="mt-3 flex flex-wrap gap-2">{['Shopify','WooCommerce','BigCommerce','Magento','Amazon','eBay','Walmart','Google Merchant Center'].map(name => <li key={name} className="rounded-md border border-line bg-paper px-2.5 py-1.5 text-sm font-semibold">{name}</li>)}</ul><div className="mt-4 rounded-lg border border-line bg-teal-50 p-3"><div className="flex items-center gap-2 font-semibold text-teal-800"><Icon name="box"/>Tires & Wheels <span className="rounded-full bg-white px-2 py-0.5 font-mono text-xs">FLAGSHIP</span></div><p className="mt-1 text-sm">Bolt pattern · offset · load index</p></div></article>
              <article className={`${panel} p-4 sm:p-5`}><h3 className="font-display text-xl font-bold">FAQ accordion</h3>{[['Where do the results go?', 'The report is delivered to the email address supplied with the check. This design preview doesn’t send email.'],['Will the check change my store?', 'No. The check is read-only.']].map(([q,a]) => <details key={q} className="group border-b border-line"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold">{q}<span className="group-open:rotate-45"><Icon name="plus" size={17}/></span></summary><p className="pb-3 text-sm text-slate-500">{a}</p></details>)}</article>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <article className={`${panel} p-4 sm:p-5`}><h3 className="font-display text-xl font-bold">Button hierarchy</h3><div className="mt-3 flex flex-wrap items-center gap-2"><a href="#components" onClick={() => setActive('components')} className={primary}>Run a free check</a><a href="#layout" onClick={() => setActive('layout')} className={secondary}>View layout</a><a href="#color" onClick={() => setActive('color')} className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-sm font-semibold text-teal-800">View colors <Icon name="arrow" size={16}/></a></div></article>
              <article className={`${panel} bg-teal-50 p-4 sm:p-5`}><div className={eyebrow}>Client proof · specimen</div><h3 className="mt-1 font-display text-xl font-bold">Testimonial block</h3><p className="mt-2 text-sm text-slate-500">Approved quote, client name, and store name go here.</p><span className="mt-2 inline-block rounded-full border border-line bg-white px-2 py-1 font-mono text-xs text-teal-800">62 → 91 · SAMPLE</span></article>
            </div>
            <article className="mt-4 rounded-xl bg-ink-950 p-4 text-white sm:p-5">
              <h3 className="font-display text-xl font-bold">Lab readout</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">{[['62','Starting score'],['91','After cleanup'],['29','Points gained'],['0','Open sample issues']].map(([value,label]) => <div key={label} className="border-l border-[#4B6558] pl-3"><div className="font-mono text-2xl text-teal-400">{value}</div><div className="mt-1 text-sm text-[#D5DCD6]">{label}</div></div>)}</div>
              <p className="mt-4 font-mono text-xs text-[#C6CEC8]">SOURCE: ILLUSTRATIVE CATALOG · NOT CLIENT RESULTS</p>
            </article>
          </section>

          <section id="layout" className="mt-9 scroll-mt-5 border-t border-line pt-8">
            <SectionHeading n="04 — Foundations" title="Layout & spacing" detail="12 columns · 8px base unit"/>
            <div className={`${panel} p-4 sm:p-5`}>
              <div className="grid grid-cols-12 gap-1.5 sm:gap-3" aria-label="Twelve-column grid example">{Array.from({ length: 12 }, (_, i) => <div key={i} className="flex h-16 items-end justify-center rounded-sm border border-[#B7DACD] bg-teal-50 pb-1 font-mono text-xs text-teal-800">{i + 1}</div>)}</div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">{[['Content width', '1200px'],['Grid gutter', '24px'],['Section padding', '128 / 72px'],['Corner radii', '6 / 12 / 20px']].map(([label, value]) => <div key={label}><span className="block font-semibold">{label}</span><span className="font-mono text-slate-500">{value}</span></div>)}</div>
            </div>
          </section>
          <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-line pt-4 text-sm text-slate-500"><span>eDatix · Ecommerce product data operations</span><a href="#overview" onClick={() => setActive('overview')} className="flex min-h-11 items-center gap-1.5 text-teal-800">Back to overview <Icon name="diagonal" size={15}/></a></footer>
        </div>
      </main>
    </div>
  )
}

const cardStudies = [
  { id: 'current', name: 'Current', note: 'The original card, shown as a reference.', use: 'Reference only · 14px body copy' },
  { id: 'readable', name: 'Read First', note: 'Same numbered card, with larger body copy and more space between lines.', use: 'Best for repeated grids and service descriptions' },
  { id: 'icons', name: 'Visual Cue', note: 'A small, familiar icon helps readers tell the four topics apart at a glance.', use: 'Best for short homepage and industry overviews' },
  { id: 'impact', name: 'Cause / Effect', note: 'A quiet teal strip connects the data problem to its business impact.', use: 'Best for diagnostic and problem-led sections' },
] as const
type CardStudy = (typeof cardStudies)[number]['id']

const studyCards = [
  ['Hidden from search', 'Missing specs leave products out of filters.', 'search', 'Missing specs → fewer products found'],
  ['Lost to returns', 'Incorrect fit and options mean wrong orders.', 'box', 'Incorrect fit → more avoidable returns'],
  ['Margin leaks', 'Stale prices quietly eat into profit.', 'price', 'Stale prices → lower margins'],
  ['Wasted ad spend', 'Traffic lands on unavailable products.', 'diagonal', 'Out-of-stock items → wasted clicks'],
] as const

const typeFindings = [
  ['01', 'Home · card descriptions', '“The hidden leak,” “What we run for you,” and the check cards rely on 14px descriptions. That’s the main reading copy in these grids.', 'Try 16px with 24px line spacing. Keep the headings and layout.'],
  ['02', 'Services, Industries & Platforms · directory cards', 'The shared directory cards also use 14px descriptions. Longer summaries are harder to scan, especially when several wrap at different points.', 'Use 16px for summaries; keep the category label compact.'],
  ['03', 'Home · industry descriptions', 'Some industry details use 14px monospace, even when the line reads like prose rather than a technical field.', 'Use Inter for explanatory sentences. Keep monospace for specs like ET35 or 5×114.3.'],
  ['04', 'Health Checks · sample findings', 'The report preview sets finding names and suggested fixes at 14px, with tighter spacing on the finding lines.', 'Test 15–16px for findings and fixes. Keep scores and compact report badges as they are.'],
] as const

function CardLab() {
  const [selected, setSelected] = useState<CardStudy>('readable')
  const study = cardStudies.find(option => option.id === selected) ?? cardStudies[1]

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return <div className="min-h-screen bg-paper text-ink-900">
    <header className="border-b border-line bg-white">
      <div className={`${siteWidth} flex min-h-17 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2`}>
        <a href="#/" aria-label="Back to eDatix website"><Brand/></a>
        <a href="#/" className={`${focusLink} text-teal-800`}>Back to website <Icon name="diagonal" size={16}/></a>
      </div>
    </header>
    <main>
      <section className="bg-ink-950 bg-[radial-gradient(ellipse_at_86%_50%,#204537,transparent_65%)] text-white">
        <div className={`${siteWidth} grid items-end gap-7 py-12 sm:py-16 lg:grid-cols-[1fr_275px]`}>
          <div>
            <p className="font-mono text-sm tracking-[.12em] text-teal-400 uppercase">The Data Lab / Design study</p>
            <h1 className={`${pageH1} mt-3`}>Easier to read. <span className="text-teal-400">Still eDatix.</span></h1>
            <p className={`${lead} mt-4 max-w-[58ch] text-[#D5DCD6]`}>Three ways to make the same cards easier to scan. The site, its palette, and its current cards haven’t changed.</p>
          </div>
          <div className="rounded-xl border border-[#4B6558] bg-ink-950 p-4">
            <p className="text-sm font-semibold text-teal-400">Standalone preview</p>
            <p className="mt-1 text-sm leading-relaxed text-[#D5DCD6]">Compare the original with three directions using the same four homepage examples.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="card-study-title" className={`${siteWidth} py-10 sm:py-14`}>
        <p className={eyebrow}>01 — Card comparison</p>
        <h2 id="card-study-title" className={`${pageH2} mt-2`}>The hidden leak.</h2>
        <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-slate-500">Bad product data doesn’t break your store. It quietly drains it. Switch between directions to see how they read in the original four-card layout.</p>
        <div role="group" aria-label="Card design to preview" className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-line bg-white p-1 sm:inline-grid sm:grid-cols-4">
          {cardStudies.map(option => <button type="button" key={option.id} aria-pressed={selected === option.id} aria-controls="card-study-preview" onClick={() => setSelected(option.id)} className={`min-h-11 rounded-lg px-3 text-sm font-semibold sm:px-5 ${selected === option.id ? 'bg-teal-800 text-white' : 'text-ink-900 hover:bg-teal-50 hover:text-teal-800'}`}>{option.name}</button>)}
        </div>
        <div id="card-study-preview" className="mt-5 rounded-2xl border border-line bg-white p-3 sm:p-6">
          <div role="status" className="mb-4 flex flex-wrap items-start justify-between gap-3 sm:mb-5">
            <div><h3 className="font-display text-2xl font-bold">{study.name}</h3><p className="mt-1 text-sm leading-relaxed text-slate-500">{study.note}</p></div>
            <span className="rounded-md bg-teal-50 px-3 py-2 text-sm font-medium text-teal-800">{study.use}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {studyCards.map(([title, body, icon, impact], i) => <article key={title} className={`${panel} flex min-w-0 flex-col items-start p-5 transition-[background-color,border-color,box-shadow,translate] duration-200 hover:border-[#83B6A5] hover:bg-[#F0FAF6] hover:shadow-md motion-safe:hover:-translate-y-0.5`}>
              {selected === 'icons' ? <div className="grid size-10 place-items-center rounded-lg bg-teal-50 text-teal-800"><Icon name={icon} size={21}/></div> : <span className={eyebrow}>{String(i + 1).padStart(2, '0')}</span>}
              <h4 className={`mt-2 font-display font-bold ${selected === 'current' ? 'text-xl' : 'text-[22px] leading-tight'}`}>{title}</h4>
              <p className={`mt-2 text-slate-500 ${selected === 'current' ? 'text-sm leading-relaxed' : 'text-base leading-6'}`}>{body}</p>
              {selected === 'impact' && <div className="mt-auto w-full pt-4"><p className="rounded-md bg-teal-50 px-3 py-2 text-sm leading-5 font-semibold text-teal-800">{impact}</p></div>}
            </article>)}
          </div>
        </div>
      </section>
      <section aria-labelledby="type-study-title" className="border-y border-line bg-white">
        <div className={`${siteWidth} py-10 sm:py-14`}>
          <p className={eyebrow}>02 — Readability audit</p>
          <h2 id="type-study-title" className={`${pageH2} mt-2`}>Where the text feels small.</h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-500">Start with text people need to read, not small labels that help them navigate. These are recommendations, not changes to the website.</p>
          <ol className="mt-6 divide-y divide-line rounded-xl border border-line">
            {typeFindings.map(([id, title, finding, change]) => <li key={id} className="grid gap-2 p-4 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,0.8fr)] sm:gap-4 sm:p-5">
              <span className={eyebrow}>{id}</span>
              <div><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-1 text-base leading-6 text-slate-500">{finding}</p></div>
              <p className="self-center rounded-lg bg-teal-50 px-3 py-2 text-sm leading-relaxed font-medium text-teal-800">{change}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <section aria-labelledby="card-study-recommendation" className={`${siteWidth} py-10 sm:py-14`}>
        <div className="rounded-2xl border border-[#B7DACD] bg-teal-50 p-5 sm:p-7">
          <p className={eyebrow}>Recommendation</p>
          <h2 id="card-study-recommendation" className="mt-2 font-display text-2xl font-bold">Read First for most cards. Visual Cue for the homepage.</h2>
          <p className="mt-2 max-w-[69ch] text-base leading-6 text-ink-900">A slightly larger body size does most of the work. Use icons where four ideas need to be distinct at a glance, and save the cause-and-effect strip for sections that explain why a problem matters.</p>
        </div>
      </section>
    </main>
  </div>
}

export default function App() {
  const [{ view, query }, setPage] = useState(readPage)
  useEffect(() => {
    function route() { setPage(readPage()) }
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])
  useEffect(() => {
    if (view === 'design') document.title = 'The Data Lab — eDatix Design System'
    if (view === 'card-lab') document.title = 'Card Study — eDatix Data Lab'
  }, [view])
  return view === 'card-lab' ? <CardLab/> : view === 'design' ? <Foundations/> : <SiteShell view={view} query={query}/>
}
