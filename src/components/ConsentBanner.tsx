'use client'

import Link from 'next/link'
import { useSite } from './SiteProviders'

/** Cookie consent in the Data Lab theme. Analytics (GA4) never loads until the visitor accepts. */
export default function ConsentBanner() {
  const { bannerOpen, setConsent, consent } = useSite()
  if (!bannerOpen) return null
  return <aside role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-50 sm:right-auto sm:left-5 sm:bottom-5 sm:max-w-md">
    <div className="rounded-xl border border-[#4B6558] bg-ink-950 p-4 text-white shadow-[0_16px_40px_#0006] sm:p-5">
      <p className="font-mono text-xs tracking-[.12em] text-teal-400 uppercase">Cookies · Your choice</p>
      <h2 className="mt-2 font-display text-lg font-bold">Help us improve eDatix?</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#D5DCD6]">We’d like to use Google Analytics cookies to understand which pages are useful. They stay off unless you accept. Essential site functions don’t use cookies. <Link href="/privacy/" className="text-teal-400 underline underline-offset-2">Privacy Policy</Link></p>
      {consent && <p className="mt-2 font-mono text-xs text-[#C6CEC8]">Current choice: {consent === 'granted' ? 'analytics accepted' : 'analytics declined'}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setConsent('granted')} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md bg-amber-500 px-4 text-sm font-semibold text-ink-950 hover:bg-amber-600">Accept analytics</button>
        <button type="button" onClick={() => setConsent('denied')} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-white px-4 text-sm font-semibold hover:bg-white/10">Decline</button>
      </div>
    </div>
  </aside>
}

export function CookieSettingsLink() {
  const { openSettings } = useSite()
  return <button type="button" onClick={openSettings} className="inline-flex min-h-11 items-center rounded-md hover:text-teal-400">Cookie settings</button>
}
