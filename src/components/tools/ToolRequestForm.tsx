'use client'

import { useState } from 'react'
import { platformNames } from '@/lib/site'
import { submitIntake } from '@/lib/submit'
import { PreviewFormNote } from '../CheckIntake'
import { track, useSite } from '../SiteProviders'
import { useSpamGuard } from '../SpamGuard'
import { Icon, eyebrow, inputClass, panel, primary } from '../ui'

/** "Get the fitment chatbot for your store" request (kind: chatbot). */
export default function ToolRequestForm() {
  const { formsLive } = useSite()
  const spam = useSpamGuard()
  const [state, setState] = useState<'' | 'busy' | 'done' | 'preview' | string>('')
  if (state === 'done') return <div role="status" className={`${panel} grid gap-2 p-5`}><p className={eyebrow}>Request received</p><h3 className="font-display text-2xl font-bold">Thanks, we’ll be in touch.</h3><p className="text-sm text-slate-500">We’ll email you to talk through setup for your store. A confirmation is on its way to your inbox.</p></div>
  return <form className={`${panel} relative grid content-start gap-3 self-start p-5`} onSubmit={async e => {
    e.preventDefault()
    if (!formsLive) { setState('preview'); return }
    setState('busy')
    const result = await submitIntake('chatbot', e.currentTarget, spam.startedAt, spam.token)
    if (result.ok) { track('chatbot_request'); setState('done'); return }
    spam.reset(); setState(result.code === 'not_configured' ? 'preview' : result.message)
  }}>
    <h3 className="font-display text-2xl font-bold">Get the fitment chatbot for your store</h3>
    <p className="text-sm text-slate-500">Tell us where you sell. We’ll connect it to your catalog and fitment data.</p>
    {!formsLive && <PreviewFormNote>Requests aren’t connected yet, so submitting won’t send anything.</PreviewFormNote>}
    {spam.guard}
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1 text-sm font-semibold">Store URL<input name="store" className={inputClass} inputMode="url" placeholder="https://yourstore.com" required maxLength={300}/></label>
      <label className="grid gap-1 text-sm font-semibold">Work email<input name="email" className={inputClass} type="email" required autoComplete="email" maxLength={254}/></label>
    </div>
    <label className="grid gap-1 text-sm font-semibold">Platform<select name="platform" className={inputClass} defaultValue=""><option value="">Select a platform</option>{[...platformNames, 'Other'].map(name => <option key={name}>{name}</option>)}</select></label>
    {state === 'preview' && <p role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-800">Preview only. Nothing was sent.</p>}
    {state && !['busy', 'preview'].includes(state) && <p role="alert" className="rounded-lg bg-[#FCEAE8] p-3 text-sm text-[#8D2929]">{state}</p>}
    <button type="submit" disabled={state === 'busy'} className={`${primary} disabled:opacity-60`}>{state === 'busy' ? 'Sending…' : <>Request the chatbot <Icon name="arrow" size={16}/></>}</button>
  </form>
}
