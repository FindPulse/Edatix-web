'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { articles, standard, standardMeasures } from '@/content/siteContent'
import { guideLinks, normalizeStore, split } from '@/lib/site'
import { submitIntake } from '@/lib/submit'
import { PreviewFormNote } from './CheckIntake'
import { track, useSite } from './SiteProviders'
import { useSpamGuard } from './SpamGuard'
import { Icon, LinkGrid, eyebrow, inputClass, panel, platformNames, primary, secondary } from './ui'

type FilterKey = 'topic' | 'platform' | 'industry'
const filterKeys: FilterKey[] = ['topic', 'platform', 'industry']

/** Guide library with industry, platform and topic filters. */
export function GuideFilters() {
  const [filters, setFilters] = useState<Record<FilterKey, string>>({ topic: '', platform: '', industry: '' })
  const matches = guideLinks.filter((_, i) => filterKeys.every(key => !filters[key] || filters[key] === articles[i][key]))
  return <>
    <div className="mb-5 grid gap-3 sm:grid-cols-3">{filterKeys.map(key => <label key={key} className="grid gap-1 text-sm font-semibold capitalize">{key}<select className={inputClass} value={filters[key]} onChange={e => setFilters({ ...filters, [key]: e.target.value })}><option value="">All</option>{Array.from(new Set(articles.map(article => article[key]))).map(option => <option key={option}>{option}</option>)}</select></label>)}</div>
    <p role="status" className="mb-3 text-sm text-slate-500">{matches.length} {matches.length === 1 ? 'guide' : 'guides'}</p>
    {matches.length ? <LinkGrid items={matches}/> : <button type="button" className={secondary} onClick={() => setFilters({ topic: '', platform: '', industry: '' })}>Clear filters</button>}
  </>
}

const entries = standard.flatMap(([prefix, pillar, rules], group) => split(rules).map((name, i) => ({ code: `${prefix}-${String(i + 1).padStart(2, '0')}`, pillar, name, measure: split(standardMeasures[group])[i] })))

function StandardInner({ requestedRule }: { requestedRule: string }) {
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
  return <><div className="mb-4 grid gap-3 sm:grid-cols-2"><label className="grid gap-1 text-sm font-semibold">Search rules<input className={inputClass} type="search" value={filter} placeholder="Try CAT-01 or product title" onChange={e => setFilter(e.target.value)}/></label><label className="grid gap-1 text-sm font-semibold">Pillar<select className={inputClass} value={pillar} onChange={e => setPillar(e.target.value)}><option value="">All pillars</option>{standard.map(([code, name]) => <option key={code}>{name}</option>)}</select></label></div><p role="status" className="mb-3 text-sm text-slate-500">{rows.length} of {entries.length} rules</p><ul className="divide-y divide-line rounded-xl border border-line">{rows.map(row => <li id={`standard-${row.code}`} tabIndex={-1} key={row.code} className={`grid scroll-mt-24 gap-1 p-4 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,2fr)] sm:gap-4 ${requestedRule === row.code ? 'bg-teal-50' : ''}`}><span className={eyebrow}>{row.code}</span><strong>{row.name}</strong><span className="text-slate-500">{row.measure}</span></li>)}</ul>{!rows.length && <button type="button" className={`${secondary} mt-3`} onClick={() => { setFilter(''); setPillar('') }}>Clear filters</button>}</>
}
function StandardWithRule() {
  return <StandardInner requestedRule={useSearchParams().get('rule') ?? ''}/>
}
/** Searchable Data Health Standard; ?rule=CAT-01 highlights and scrolls to a rule. */
export function StandardTable() {
  return <Suspense fallback={<StandardInner requestedRule=""/>}><StandardWithRule/></Suspense>
}

/** Contact form. Live: posts to /api/intake. Not configured: opens an email draft the visitor sends themselves. */
export function ContactForm() {
  const { formsLive } = useSite()
  const spam = useSpamGuard()
  const [state, setState] = useState<'' | 'busy' | 'done' | string>('')
  if (state === 'done') return <div role="status" className={`${panel} grid gap-2 p-5`}><p className={eyebrow}>Message sent</p><h2 className="font-display text-2xl font-bold">Thanks, we’ve got it.</h2><p className="text-sm text-slate-500">We’ll reply to the email address you gave during US business hours (Mon–Fri). A confirmation is on its way to your inbox.</p></div>
  return <form className={`${panel} relative grid gap-3 p-5`} onSubmit={async e => {
    e.preventDefault()
    const form = e.currentTarget
    if (!formsLive) { const fields = new FormData(form); const body = ['name', 'email', 'store', 'platform', 'message'].map(key => `${key.charAt(0).toUpperCase()}${key.slice(1)}: ${fields.get(key) || '—'}`).join('\n'); window.location.href = `mailto:info@edatix.com?subject=eDatix%20walkthrough&body=${encodeURIComponent(body)}`; return }
    setState('busy')
    const result = await submitIntake('contact', form, spam.startedAt, spam.token)
    if (result.ok) { track('contact_submit'); setState('done'); return }
    spam.reset(); setState(result.message)
  }}><h2 className="font-display text-2xl font-bold">Tell us about your store</h2><p className="text-sm text-slate-500">{formsLive ? 'Send us a few details and we’ll reply by email.' : 'Open a draft in your email app, review it, then send when you’re ready.'}</p>{!formsLive && <PreviewFormNote>This form doesn’t send anything from the website. It only opens an email draft that you send yourself.</PreviewFormNote>}{spam.guard}<label className="grid gap-1 text-sm font-semibold">Name<input name="name" className={inputClass} required autoComplete="name" maxLength={120}/></label><label className="grid gap-1 text-sm font-semibold">Work email<input name="email" className={inputClass} type="email" required autoComplete="email" maxLength={254}/></label><label className="grid gap-1 text-sm font-semibold">Store URL<input name="store" className={inputClass} type="url" placeholder="https://yourstore.com" maxLength={300} ref={el => { if (el && !el.value) el.value = normalizeStore(new URLSearchParams(window.location.search).get('store') ?? '').slice(0, 300) }}/></label><label className="grid gap-1 text-sm font-semibold">Platform<select name="platform" className={inputClass} defaultValue=""><option value="">Select a platform</option>{[...platformNames, 'Other'].map(name => <option key={name}>{name}</option>)}</select></label><label className="grid gap-1 text-sm font-semibold">What do you need help with?<textarea name="message" className={`${inputClass} min-h-24 py-2`} required rows={3} maxLength={2000}/></label>{state && state !== 'busy' && <p role="alert" className="rounded-lg bg-[#FCEAE8] p-3 text-sm text-[#8D2929]">{state}</p>}<button type="submit" disabled={state === 'busy'} className={`${primary} disabled:opacity-60`}>{formsLive ? (state === 'busy' ? 'Sending…' : <>Send message <Icon name="arrow" size={16}/></>) : <>Open email draft <Icon name="mail" size={16}/></>}</button></form>
}
