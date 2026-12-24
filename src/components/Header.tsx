'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { diagnosticRuleCodes } from '@/content/siteContent'
import { catalog, desktopNav, groups, industries, sampleReport, walkthrough, type Destination } from '@/lib/site'
import { Brand, Icon, Score, eyebrow, focusLink, iconButton, primary, secondary, siteWidth } from './ui'

/** Image card on the right of each mega menu, and under each group in the mobile menu (Make "MenuArtwork"). */
const menuArt: Record<string, { image: string; kicker: string; title: string; link: Destination }> = {
  services: { image: '/edatix-heroes/services.webp', kicker: 'Managed product data', title: 'From source files to storefront.', link: { name: 'Explore services', path: '/services/' } },
  industries: { image: '/edatix-wheel.webp', kicker: 'Flagship industry', title: 'Built on tire and wheel expertise.', link: { name: 'Explore Tires & Wheels', path: industries[0].path } },
  platforms: { image: '/edatix-heroes/platforms.webp', kicker: 'Storefronts & marketplaces', title: 'Work where your data lives.', link: { name: 'Explore platforms', path: '/platforms/' } },
  resources: { image: '/edatix-heroes/wheel-visualizer.webp', kicker: 'Featured resource', title: 'See fitment data in action.', link: { name: 'Explore the wheel visualizer', path: '/industries/tires-wheels/wheel-visualizer/' } },
}

function MenuArtwork({ groupId, onNavigate }: { groupId: string; onNavigate: () => void }) {
  const art = menuArt[groupId]
  if (!art) return null
  return <aside data-menu-art={groupId} className="self-start overflow-hidden rounded-xl border border-[#4B6558] bg-ink-950 text-white">
    <Link href={art.link.path} onClick={onNavigate} tabIndex={-1} aria-hidden="true" className="block aspect-[2/1] overflow-hidden bg-[radial-gradient(ellipse_at_center,#245444,#1a1a19)]"><Image src={art.image} alt="" width={584} height={292} sizes="292px" loading="eager" className="h-full w-full object-cover transition-transform duration-300 motion-safe:hover:scale-[1.03]"/></Link>
    <div className="border-t border-[#4B6558] px-4 pt-3 pb-2">
      <p className="font-mono text-xs font-medium tracking-wide text-teal-400 uppercase">{art.kicker}</p>
      <p className="mt-1 font-display text-lg leading-tight font-bold">{art.title}</p>
      <Link href={art.link.path} onClick={onNavigate} className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-left text-sm font-semibold text-amber-500 hover:underline">{art.link.name}<Icon name="arrow" size={15}/></Link>
    </div>
  </aside>
}

export function CheckCta({ label = 'Run a free check', onNavigate }: { label?: string; onNavigate?: () => void }) {
  return <Link href={catalog.path} className={primary} onClick={onNavigate}>{label}<span className="hidden sm:inline-flex"><Icon name="arrow" size={16}/></span></Link>
}

export default function Header() {
  const pathname = usePathname()
  const [announcement, setAnnouncement] = useState(true)
  const [menu, setMenu] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileGroup, setMobileGroup] = useState('')
  const headerRef = useRef<HTMLElement>(null)
  const mobileRef = useRef<HTMLDialogElement>(null)
  const group = groups.find(item => item.id === menu)

  // Close menus whenever the route changes.
  useEffect(() => {
    setMenu('') // eslint-disable-line react-hooks/set-state-in-effect
    mobileRef.current?.close()
  }, [pathname])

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

  const closeAll = () => { setMenu(''); mobileRef.current?.close() }
  const renderMenuItems = (items: Destination[]) => items.map(item => <li key={item.path}><Link href={item.path} onClick={closeAll} className="flex min-h-11 w-full items-start gap-2 rounded-md px-3 py-2.5 text-left hover:bg-teal-50">
    {item.icon && <span className="mt-0.5 shrink-0 text-teal-700"><Icon name={item.icon} size={17}/></span>}
    <span><span className="block text-sm font-semibold">{item.name}{item.flagship && <span className="ml-1.5 inline-block rounded-full bg-teal-50 px-2 py-0.5 font-mono text-xs text-teal-800">FLAGSHIP</span>}</span>{item.detail && <span className="mt-0.5 block text-sm text-slate-500">{item.detail}</span>}</span>
  </Link></li>)

  return <>
    {announcement && <div className="bg-ink-950 text-white"><div className={`${siteWidth} relative flex min-h-11 items-center justify-center pr-14 pl-4 sm:pl-14`}>
      <Link href={catalog.path} className="min-h-11 rounded-sm py-1.5 text-center font-mono text-sm hover:text-teal-400">Free Catalog Health Check — <span className="text-teal-400">{diagnosticRuleCodes[0].length} catalog checks →</span></Link>
      <button type="button" aria-label="Dismiss announcement" className={`${iconButton} absolute right-1 top-1/2 -translate-y-1/2 hover:bg-white/10 sm:right-5`} onClick={() => { setAnnouncement(false); document.getElementById('site-logo')?.focus() }}><Icon name="close" size={16}/></button>
    </div></div>}
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-line bg-white" onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu('') }}>
      <div className={`${siteWidth} flex min-h-[72px] items-center justify-between gap-2`}>
        <Link id="site-logo" href="/" onClick={() => setMenu('')} aria-label="eDatix home" className="shrink-0 rounded-md"><Brand/></Link>
        <nav aria-label="Website primary navigation" className="hidden items-center gap-0.5 min-[1120px]:flex">
          {desktopNav.map(item => 'id' in item ? <div key={item.id} className="contents">
            <button type="button" id={`nav-${item.id}`} aria-expanded={menu === item.id} aria-controls={menu === item.id ? 'site-mega-panel' : undefined} className={`${focusLink} gap-1.5 ${menu === item.id ? 'bg-teal-50 text-teal-800' : ''}`} onClick={() => setMenu(menu === item.id ? '' : item.id)}>{item.label}<span className={menu === item.id ? 'rotate-180' : ''}><Icon name="chevron" size={14}/></span></button>
            {group?.id === item.id && <div id="site-mega-panel" className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-80px)] overflow-auto border-y border-line bg-white shadow-[0_20px_36px_#1a1a191c]">
              <div className={`${siteWidth} grid grid-cols-[1fr_252px] gap-5 py-5 xl:grid-cols-[1fr_292px]`}>
                <div><div className={`${eyebrow} mb-2 px-3`}>{group.label}</div><ul className={`grid gap-1 ${group.id === 'services' ? 'grid-cols-2' : 'grid-cols-3'}`}>{renderMenuItems(group.links)}</ul><Link href={group.hub.path} onClick={closeAll} className={`${focusLink} mt-2 text-teal-800`}>{group.hub.name}<Icon name="arrow" size={15}/></Link></div>
                {group.id === 'checks' ? <div className="flex flex-col items-start justify-center rounded-xl bg-teal-50 p-4"><div className="flex w-full items-center gap-2"><div className="w-31 shrink-0 rounded-lg bg-ink-950"><Score value={64} compact/></div><div className="font-display text-lg leading-tight font-bold">See what’s in a report.</div></div><Link href={sampleReport.path} onClick={closeAll} className={`${focusLink} mt-2 text-teal-800`}>See a sample report <Icon name="arrow" size={15}/></Link></div> : <MenuArtwork groupId={group.id} onNavigate={closeAll}/>}
              </div>
            </div>}
          </div> : <Link key={item.path} href={item.path} className={`${focusLink} ${pathname === item.path ? 'text-teal-800' : ''}`} aria-current={pathname === item.path ? 'page' : undefined}>{item.name}</Link>)}
        </nav>
        <div className="hidden items-center gap-1 min-[1120px]:flex xl:gap-2">
          <Link href={walkthrough.path} className={`${focusLink} whitespace-nowrap`}>Book a walkthrough</Link><CheckCta/>
        </div>
        <div className="flex items-center gap-1.5 min-[1120px]:hidden">
          <CheckCta label="Free check"/>
          <button type="button" className={iconButton} aria-label="Open website menu" aria-expanded={mobileOpen} aria-controls="site-mobile-menu" onClick={() => { setMobileGroup(''); mobileRef.current?.showModal(); setMobileOpen(true) }}><Icon name="menu" size={23}/></button>
        </div>
      </div>
    </header>
    <dialog ref={mobileRef} id="site-mobile-menu" aria-label="Website menu" onClose={() => setMobileOpen(false)} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink-900 backdrop:bg-ink-950/60">
      <div className="flex min-h-[72px] items-center justify-between gap-2 border-b border-line px-4"><Brand/><button type="button" autoFocus aria-label="Close website menu" className={iconButton} onClick={() => mobileRef.current?.close()}><Icon name="close"/></button></div>
      <nav aria-label="Mobile website navigation" className="px-4 py-3">
        {desktopNav.map(item => 'id' in item ? <div key={item.id} className="border-b border-line"><button type="button" aria-expanded={mobileGroup === item.id} aria-controls={`mobile-${item.id}`} className="flex min-h-12 w-full items-center justify-between rounded-md px-2 text-left font-semibold" onClick={() => setMobileGroup(mobileGroup === item.id ? '' : item.id)}>{item.label}<span className={mobileGroup === item.id ? 'rotate-180' : ''}><Icon name="chevron" size={16}/></span></button><div id={`mobile-${item.id}`} hidden={mobileGroup !== item.id} className="pb-2 pl-2"><ul>{renderMenuItems([...item.links, ...(item.id === 'checks' ? [sampleReport] : []), ...(item.id !== 'resources' ? [item.hub] : [])])}</ul>{mobileGroup === item.id && item.id !== 'checks' && <div className="my-2 max-w-xs"><MenuArtwork groupId={item.id} onNavigate={closeAll}/></div>}</div></div> : <Link key={item.path} href={item.path} onClick={closeAll} className="flex min-h-12 w-full items-center rounded-md border-b border-line px-2 text-left font-semibold">{item.name}</Link>)}
        <div className="mt-4 flex flex-wrap gap-2"><CheckCta onNavigate={closeAll}/><Link href={walkthrough.path} onClick={closeAll} className={secondary}>Book a walkthrough</Link></div>
      </nav>
    </dialog>
  </>
}
