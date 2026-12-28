'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { checkErrors, needsAnotherWay, runCheckRequest, type CheckEvent } from '@/lib/run-check'
import { useSpamGuard } from './SpamGuard'
import { track, useSite } from './SiteProviders'
import { diagnostics } from '@/content/siteContent'
import { TOOL_RULES } from '@/lib/checks/tools'
import { checkLinks, checkSlugs, normalizeStore, thankYou, walkthrough } from '@/lib/site'
import { Icon, eyebrow, inputClass, lead, pageH1, panel, platformNames, primary, siteWidth } from './ui'

/** Campaign attribution tokens are kept short and to safe characters; never emails or report data. */
const token = (value: string | null, max = 64) => (value ?? '').trim().replace(/[^\w.-]/g, '').slice(0, max)

export function PreviewFormNote({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md border border-dashed border-teal-700 bg-teal-50 px-3 py-2 text-sm text-teal-800"><strong className="font-semibold">Preview form.</strong> {children}</p>
}

const stages = { finding: 'Finding your store', products: 'Reading your products', pages: 'Reading product details', images: 'Testing product images', checking: 'Running the checks' }
function CheckProgress({ event }: { event: Extract<CheckEvent, { type: 'progress' }> }) {
  const share = event.done && event.total ? Math.min(100, Math.round(event.done / event.total * 100)) : undefined
  return <div className="grid gap-3 rounded-lg bg-teal-50 p-4"><p role="status" className="text-sm font-semibold text-teal-800">{stages[event.stage]}{event.done ? <span className="font-mono font-normal"> · {event.done.toLocaleString('en-US')}{event.total ? ` of ${event.total.toLocaleString('en-US')}` : ''}</span> : '…'}</p>
    <div className="h-1.5 overflow-hidden rounded-full bg-[#CFE7DE]" aria-hidden="true"><div className={`h-full rounded-full bg-teal-700 transition-[width] duration-500 ${share === undefined ? 'w-1/4 animate-pulse' : ''}`} style={share === undefined ? undefined : { width: `${share}%` }}/></div>
    <p className="text-sm text-slate-500">This can take up to 4 minutes. Keep this page open and your report will open here.</p></div>
}

function Intake({ index, params }: { index: number; params: URLSearchParams }) {
  const check = checkLinks[index]
  const data = diagnostics[index]
  const [store, setStore] = useState(() => normalizeStore(params.get('store') || ''))
  const [previewed, setPreviewed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<{ code: string; id?: string } | null>(null)
  const [progress, setProgress] = useState<Extract<CheckEvent, { type: 'progress' }> | null>(null)
  const { formsLive } = useSite()
  const spam = useSpamGuard()
  const router = useRouter()
  const companyName = params.get('co')?.trim().slice(0, 80)
  return <>
    {params.get('src') === 'email' && companyName && <aside className="border-b border-[#B7DACD] bg-teal-50"><p className={`${siteWidth} py-3 text-sm break-words text-teal-800`}>Hi {companyName}, your {check.name}{params.get('store') ? ` for ${normalizeStore(params.get('store') || '')}` : ''} is ready to request.</p></aside>}
    <section id="check-intake" className="scroll-mt-20"><div className={`${siteWidth} grid items-start gap-8 py-12 md:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16`}><div className="md:sticky md:top-28 md:pt-6"><p className={eyebrow}>Free check / {data.code}</p><h1 className={`${pageH1} mt-4`}>{data.title}</h1><p className={`${lead} mt-4 max-w-[44ch] text-slate-500`}>{data.intro}</p><ul className="mt-5 flex flex-wrap gap-2">{[`${TOOL_RULES[index].length} checks`, 'Read-only', 'Report in minutes'].map(label => <li key={label} className="rounded-md border border-line bg-white px-3 py-2 font-mono text-sm">{label}</li>)}</ul></div>
      <article className={`${panel} p-4 shadow-sm sm:p-6`}>
        <form className="relative grid gap-3" aria-describedby={formsLive ? undefined : 'preview-notice'} onSubmit={async e => {
          e.preventDefault()
          if (!formsLive) { setPreviewed(true); return }
          if (busy) return
          const fields = Object.fromEntries(Array.from(new FormData(e.currentTarget)).filter(([, value]) => typeof value === 'string'))
          const file = new FormData(e.currentTarget).get('csv')
          setFailure(null)
          if (file instanceof File && file.size > 4_000_000) { setFailure({ code: 'csv_size' }); return }
          setBusy(true); setProgress({ type: 'progress', stage: 'finding' })
          const csv = file instanceof File && file.size ? await file.text() : undefined
          const result = await runCheckRequest({ fields, csv, startedAt: spam.startedAt, turnstileToken: spam.token }, setProgress)
          if (result.type === 'done') { track('check_submit', { check: checkSlugs[index] }); router.push(`/free-checks/report/${result.id}/`); return }
          if (result.code === 'not_configured') setPreviewed(true); else setFailure({ code: result.code, id: result.id })
          spam.reset(); setBusy(false); setProgress(null)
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
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid min-w-0 content-start gap-1 text-sm font-semibold">Industry<select name="industry" required className={inputClass} defaultValue=""><option value="" disabled>Select industry</option>{[['tires', 'Tires & wheels'], ['auto', 'Auto parts'], ['supplements', 'Health & supplements'], ['apparel', 'Fashion & apparel'], ['furniture', 'Home & furniture'], ['other', 'Something else']].map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select></label>
            <label className="grid min-w-0 content-start gap-1 text-sm font-semibold">Do you list on Google?<select name="google" className={inputClass} defaultValue="yes"><option value="yes">Yes, or planning to</option><option value="no">No</option></select></label>
          </div>
          <fieldset className="grid gap-1"><legend className="mb-1 text-sm font-semibold">What matters most to you?</legend><div className="grid gap-2 sm:grid-cols-3">{[['data', 'Clean data'], ['rules', 'Blocked listings'], ['both', 'Both']].map(([value, name]) => <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-sm has-checked:border-teal-700 has-checked:bg-teal-50"><input type="radio" name="focus" value={value} defaultChecked={value === 'both'} className="accent-teal-700"/>{name}</label>)}</div></fieldset>
          {index !== 3 && <label className="grid gap-1 rounded-md border border-dashed border-[#8D938D] p-3 text-sm font-semibold">Product CSV (optional)<input name="csv" className="min-h-11 w-full min-w-0 text-sm file:mr-2 file:min-h-11 file:rounded-md file:border-0 file:bg-teal-50 file:px-2 file:text-teal-800" type="file" accept=".csv,text/csv"/><span className="font-normal text-slate-500">Used instead of your storefront. Product fields only, no customer or order data. We don’t keep the file.</span></label>}
          <button className={`${primary} w-full disabled:opacity-60`} type="submit" disabled={busy}>{busy ? 'Checking your store…' : <>Run my free check <Icon name="arrow" size={16}/></>}</button><p className="text-sm text-slate-500">Read-only. We never change your store during a check.</p>
          {progress && <CheckProgress event={progress}/>}
          {failure && <div role="alert" className="grid gap-2 rounded-lg bg-[#FCEAE8] p-3 text-sm text-[#8D2929]"><p>{checkErrors[failure.code] ?? checkErrors.error}</p>{needsAnotherWay(failure.code) && <><p>{index === 3 ? 'This check needs public pages. You can still check the product data itself: run the Catalog Health Check and upload a product CSV.' : 'You can still run this check: add a product CSV above and try again.'}</p><p className="flex flex-wrap gap-x-4 gap-y-1">{index === 3 && <Link href={checkLinks[0].path} className="font-semibold underline">Open the Catalog Health Check</Link>}<Link href={walkthrough.path} className="font-semibold underline">Ask us to check it by hand</Link></p></>}{failure.code === 'used' && <p className="flex flex-wrap gap-x-4 gap-y-1">{failure.id && <Link href={`/free-checks/report/${failure.id}/`} className="font-semibold underline">Open the report</Link>}<Link href={walkthrough.path} className="font-semibold underline">Book a walkthrough for a fresh check</Link></p>}</div>}
          {previewed && <div role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-800">Preview only. No check was run, and no email was sent. <Link href={`${thankYou.path}?check=${checkSlugs[index]}`} className="font-semibold underline">See the confirmation page design</Link></div>}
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
