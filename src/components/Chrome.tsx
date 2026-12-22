'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { checkHref, checkLinks, normalizeStore, thankYou, walkthrough } from '@/lib/site'
import { submitIntake } from '@/lib/submit'
import { CheckCta } from './Header'
import { track, useSite } from './SiteProviders'
import { useSpamGuard } from './SpamGuard'
import { Icon, Score, iconButton, inputClass, primary, siteWidth } from './ui'

/** Store-domain form used in the home hero and sticky bar. It only navigates to the check page with ?store= prefilled. */
export function StoreForm({ variant }: { variant: 'hero' | 'bar' }) {
  const router = useRouter()
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    router.push(checkHref(normalizeStore(String(new FormData(e.currentTarget).get('site') || ''))))
  }
  if (variant === 'bar') return <form className="col-span-2 row-start-2 flex min-w-0 gap-2 sm:w-auto" onSubmit={submit}><input name="site" aria-label="Your store domain" placeholder="yourstore.com" className="min-h-11 w-full min-w-0 rounded-md border border-[#818C83] bg-ink-900 px-3 text-sm placeholder:text-[#C6CEC8] sm:w-52"/><button type="submit" className={`${primary} shrink-0`}>Check it free</button></form>
  return <form className="mt-6 flex flex-wrap gap-2" onSubmit={submit}><input name="site" aria-label="Your store domain" placeholder="yourstore.com" className={`${inputClass} min-w-0 flex-1 basis-40`}/><button type="submit" className={primary}>Get my free Health Score <Icon name="arrow" size={16}/></button></form>
}

/** Final CTA band; the sample score animates 54 → 91 the first time the band scrolls into view. */
export function CtaBand() {
  const bandRef = useRef<HTMLElement>(null)
  const [clean, setClean] = useState(false)
  useEffect(() => {
    if (!bandRef.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setClean(true); observer.disconnect() }
    }, { threshold: 0.45 })
    observer.observe(bandRef.current)
    return () => observer.disconnect()
  }, [])
  return <section ref={bandRef} tabIndex={-1} aria-label="Final call to action" className="relative isolate scroll-mt-20 overflow-hidden bg-ink-950 text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px),radial-gradient(ellipse_at_78%_45%,#184334,transparent_60%)] bg-size-[32px_32px,32px_32px,100%_100%]"/>
    <div className={`${siteWidth} grid items-center gap-7 py-[72px] md:grid-cols-[1.3fr_.7fr] lg:py-24`}>
      <div><p className="font-mono text-xs tracking-[.12em] text-teal-400">FREE · NO CALL NEEDED</p><h2 className="mt-3 max-w-[18ch] font-display text-[32px] leading-tight font-bold tracking-[-.045em] sm:text-[44px]">Find out what your product data is costing you.</h2><p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#D5DCD6]">Run any of our five free checks. Get a scored report by email. Fix it yourself — or let our team fix it for you.</p><div className="mt-6 flex flex-wrap gap-2"><CheckCta/><Link href={walkthrough.path} className="inline-flex min-h-11 items-center rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10">Book a walkthrough</Link></div></div>
      <div className="w-full max-w-64 justify-self-center rounded-xl border border-[#4B6558] bg-[#202822] p-3"><Score value={clean ? 91 : 54}/><p className="pb-1 text-center font-mono text-xs tracking-[.1em] text-teal-400">54 → 91 · SAMPLE SCORE</p></div>
    </div>
  </section>
}

/** Newsletter form. Live once intake is configured; otherwise it never claims a subscription was created. */
export function NewsletterForm() {
  const { formsLive } = useSite()
  const spam = useSpamGuard()
  const [state, setState] = useState<'' | 'preview' | 'busy' | 'done' | string>('')
  return <form className="relative grid gap-2" aria-describedby={formsLive ? undefined : 'preview-notice'} onSubmit={async e => {
    e.preventDefault()
    const form = e.currentTarget
    if (!formsLive) { setState('preview'); return }
    setState('busy')
    const result = await submitIntake('newsletter', form, spam.startedAt, spam.token)
    if (result.ok) { track('newsletter_signup'); setState('done'); form.reset(); return }
    spam.reset(); setState(result.code === 'not_configured' ? 'preview' : result.message)
  }}>{spam.guard}<div className="flex flex-wrap gap-2"><input className="min-h-11 min-w-0 flex-1 rounded-md border border-[#818C83] bg-ink-950 px-3 text-sm text-white placeholder:text-[#C6CEC8]" type="email" name="email" aria-label="Newsletter email" placeholder="Work email" required maxLength={254} onChange={() => setState('')}/><button type="submit" disabled={state === 'busy'} className="min-h-11 rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10 disabled:opacity-60">{state === 'busy' ? 'Sending…' : 'Subscribe'}</button></div>
    {state === 'preview' && <p role="status" className="text-sm text-teal-400">Preview only: the newsletter isn’t connected yet, so no subscription was created.</p>}
    {state === 'done' && <p role="status" className="text-sm text-teal-400">Thanks, you’re subscribed. Check your inbox for a confirmation.</p>}
    {state && !['preview', 'busy', 'done'].includes(state) && <p role="alert" className="text-sm text-[#FFAAAA]">{state}</p>}
  </form>
}

const pagePath = (path: string) => path.replace(/\/+$/, '') || '/'

/** Sticky Catalog Health Check bar, shown after 40% scroll; hidden on check intake pages. */
export function StickyCheckBar() {
  const pathname = usePathname()
  const [showBar, setShowBar] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const { bannerOpen } = useSite()
  const onCheck = [...checkLinks, thankYou].some(item => pagePath(item.path) === pagePath(pathname))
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
  if (dismissed || onCheck) return null
  return <>
    <div aria-hidden="true" className="h-32 bg-ink-900 sm:h-20"/>
    {showBar && !bannerOpen && <aside aria-label="Sticky Catalog Health Check" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#4B6558] bg-ink-950 text-white shadow-[0_-8px_30px_#0003]"><div className={`${siteWidth} grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 py-2 sm:flex sm:gap-3`}><p className="text-sm font-semibold sm:mr-auto">How healthy is your catalog?</p><StoreForm variant="bar"/><button type="button" aria-label="Dismiss sticky check bar" className={`${iconButton} col-start-2 row-start-1 hover:bg-white/10`} onClick={() => { setDismissed(true); document.getElementById('site-logo')?.focus({ preventScroll: true }) }}><Icon name="close" size={17}/></button></div></aside>}
  </>
}

/** Move focus to <main> after client-side navigation (Make behaviour), except for in-page rule deep links. */
export function RouteFocus() {
  const pathname = usePathname()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (window.location.search.includes('rule=')) return
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}
