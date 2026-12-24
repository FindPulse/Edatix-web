'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { submitIntake } from '@/lib/submit'
import { useSpamGuard } from './SpamGuard'
import { track, useSite } from './SiteProviders'
import { diagnosticRuleCodes, diagnostics } from '@/content/siteContent'
import { checkLinks, checkSlugs, normalizeStore, thankYou } from '@/lib/site'
import { Icon, eyebrow, inputClass, lead, pageH1, panel, platformNames, primary, siteWidth } from './ui'

/** Campaign attribution tokens are kept short and to safe characters; never emails or report data. */
const token = (value: string | null, max = 64) => (value ?? '').trim().replace(/[^\w.-]/g, '').slice(0, max)

export function PreviewFormNote({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md border border-dashed border-teal-700 bg-teal-50 px-3 py-2 text-sm text-teal-800"><strong className="font-semibold">Preview form.</strong> {children}</p>
}

function Intake({ index, params }: { index: number; params: URLSearchParams }) {
  const check = checkLinks[index]
  const data = diagnostics[index]
  const [fileName, setFileName] = useState('')
  const [store, setStore] = useState(() => normalizeStore(params.get('store') || ''))
  const [previewed, setPreviewed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { formsLive } = useSite()
  const spam = useSpamGuard()
  const router = useRouter()
  const companyName = params.get('co')?.trim().slice(0, 80)
  return <>
    {params.get('src') === 'email' && companyName && <aside className="border-b border-[#B7DACD] bg-teal-50"><p className={`${siteWidth} py-3 text-sm break-words text-teal-800`}>Hi {companyName}, your {check.name}{params.get('store') ? ` for ${normalizeStore(params.get('store') || '')}` : ''} is ready to request.</p></aside>}
    <section id="check-intake" className="scroll-mt-20"><div className={`${siteWidth} grid items-start gap-8 py-12 md:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16`}><div className="md:sticky md:top-28 md:pt-6"><p className={eyebrow}>Free check / {data.code}</p><h1 className={`${pageH1} mt-4`}>{data.title}</h1><p className={`${lead} mt-4 max-w-[44ch] text-slate-500`}>{data.intro}</p><ul className="mt-5 flex flex-wrap gap-2">{[`${diagnosticRuleCodes[index].length} checks`, 'Read-only', 'Report by email'].map(label => <li key={label} className="rounded-md border border-line bg-white px-3 py-2 font-mono text-sm">{label}</li>)}</ul></div>
      <article className={`${panel} p-4 shadow-sm sm:p-6`}>
        <form className="relative grid gap-3" aria-describedby={formsLive ? undefined : 'preview-notice'} onSubmit={async e => {
          e.preventDefault()
          if (!formsLive) { setPreviewed(true); return }
          if (busy) return
          setBusy(true); setError('')
          const result = await submitIntake('check', e.currentTarget, spam.startedAt, spam.token)
          if (result.ok) { track('check_submit', { check: checkSlugs[index] }); router.push(`${thankYou.path}?check=${checkSlugs[index]}`); return }
          if (result.code === 'not_configured') setPreviewed(true); else setError(result.message)
          spam.reset(); setBusy(false)
        }}>
          <h2 className="font-display text-2xl font-bold">Run your free check</h2>
          <p className="text-sm text-slate-500">Start with your storefront address. No store login is needed.</p>
          {!formsLive && <PreviewFormNote>Check intake isn’t connected yet, so submitting won’t run a check or send a report.</PreviewFormNote>}
          {spam.guard}
          <input type="hidden" name="check" value={checkSlugs[index]}/>
          <input type="hidden" name="src" value={token(params.get('src'))}/>
          <input type="hidden" name="cmp" value={token(params.get('cmp'))}/>
          <input type="hidden" name="co" value={companyName ?? ''}/>
          <label className="grid gap-1 text-sm font-semibold">Store URL<input id="catalog-store" className={inputClass} inputMode="url" name="store" placeholder="https://yourstore.com" required value={store} onChange={e => { e.target.setCustomValidity(''); setStore(e.target.value); setPreviewed(false) }} onBlur={e => setStore(normalizeStore(e.target.value))} onInvalid={e => { if (e.currentTarget.value) e.currentTarget.setCustomValidity('Enter a store domain or an HTTPS URL.') }} pattern={String.raw`(?:https?:\/\/)?[^\s\/]+\.[^\s\/]+(?:\/[^\s]*)?`}/></label>
          <label className="grid gap-1 text-sm font-semibold">Work email<input className={inputClass} name="email" type="email" required placeholder="you@yourstore.com" onChange={() => setPreviewed(false)}/></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1 text-sm font-semibold">Platform<select name="platform" className={inputClass} defaultValue=""><option value="">Select platform</option>{[...platformNames, 'Other'].map(name => <option key={name}>{name}</option>)}</select></label>
            <label className="grid min-w-0 gap-1 text-sm font-semibold">Catalog size<select name="size" className={inputClass} defaultValue=""><option value="">Select SKU range</option>{['Under 500', '500–1,999', '2,000–9,999', '10,000+'].map(name => <option key={name}>{name}</option>)}</select></label>
          </div>
          {data.csv && formsLive && <p className="rounded-md border border-dashed border-[#8D938D] p-3 text-sm text-slate-500"><strong className="text-ink-900">Have a product CSV?</strong> Reply to our confirmation email with it attached (product fields only, no customer or order data).</p>}
          {data.csv && !formsLive && <label className="grid gap-1 rounded-md border border-dashed border-[#8D938D] p-3 text-sm font-semibold">Product CSV (optional)<input className="min-h-11 w-full min-w-0 text-sm file:mr-2 file:min-h-11 file:rounded-md file:border-0 file:bg-teal-50 file:px-2 file:text-teal-800" type="file" accept=".csv,text/csv" onChange={e => setFileName(e.target.files?.[0]?.name ?? '')}/>{fileName && <span className="break-all font-normal text-slate-500">Selected locally, not uploaded: {fileName}</span>}</label>}
          <button className={`${primary} w-full disabled:opacity-60`} type="submit" disabled={busy}>{busy ? 'Sending…' : <>Run my free check <Icon name="arrow" size={16}/></>}</button><p className="text-sm text-slate-500">Read-only. We never change your store during a check.</p>
          {error && <p role="alert" className="rounded-lg bg-[#FCEAE8] p-3 text-sm text-[#8D2929]">{error}</p>}
          {previewed && <div role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-800">Preview only. No check was run, no file was uploaded, and no email was sent. <Link href={`${thankYou.path}?check=${checkSlugs[index]}`} className="font-semibold underline">See the confirmation page design</Link></div>}
        </form>
      </article></div></section>
  </>
}

function WithParams({ index }: { index: number }) {
  const params = useSearchParams()
  return <Intake index={index} params={new URLSearchParams(params.toString())}/>
}

/** Prerendered without params, then hydrated with campaign prefill from the URL. */
export default function CheckIntake({ index }: { index: number }) {
  return <Suspense fallback={<Intake index={index} params={new URLSearchParams()}/>}><WithParams index={index}/></Suspense>
}

/** Optional check summary on the confirmation page (check name only; the email is never put in the URL). */
function SummaryInner() {
  const { formsLive } = useSite()
  const slug = useSearchParams().get('check')
  const index = checkSlugs.indexOf(slug ?? '')
  if (index < 0) return null
  return <aside className="min-w-0 rounded-[20px] border border-[#4B6558] bg-ink-950 p-5 text-white sm:p-6"><p className="font-mono text-xs tracking-widest text-teal-400 uppercase">Check summary</p><dl className="mt-4 divide-y divide-[#4B6558] border-y border-[#4B6558]"><div className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-4"><dt className="text-sm font-semibold">Check</dt><dd className="font-mono text-sm text-[#D5DCD6]">{checkLinks[index].name}</dd></div>{!formsLive && <div className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-4"><dt className="text-sm font-semibold">Status</dt><dd className="font-mono text-sm text-[#D5DCD6]">Not submitted (preview)</dd></div>}</dl></aside>
}
export function CheckSummary() {
  return <Suspense fallback={null}><SummaryInner/></Suspense>
}
