'use client'

import Script from 'next/script'
import { useEffect, useId, useRef, useState } from 'react'
import { useSite } from './SiteProviders'

declare global {
  interface Window { turnstile?: { render: (el: HTMLElement, options: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id: string) => void } }
}

/**
 * Bot protection for every form: a hidden honeypot field, a "time on form" stamp, and (when
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is set) a Cloudflare Turnstile challenge that is usually invisible.
 */
export function useSpamGuard() {
  const { turnstileSiteKey } = useSite()
  const [startedAt] = useState(() => Date.now())
  const [token, setToken] = useState('')
  const holder = useRef<HTMLDivElement>(null)
  const widget = useRef('')
  const [scriptReady, setScriptReady] = useState(false)
  const id = useId()

  useEffect(() => {
    if (!turnstileSiteKey || !scriptReady || !holder.current || !window.turnstile || widget.current) return
    widget.current = window.turnstile.render(holder.current, { sitekey: turnstileSiteKey, appearance: 'interaction-only', callback: setToken, 'expired-callback': () => setToken(''), 'error-callback': () => setToken('') })
    return () => { if (widget.current) { window.turnstile?.remove(widget.current); widget.current = '' } }
  }, [turnstileSiteKey, scriptReady])

  const reset = () => { if (widget.current) { window.turnstile?.reset(widget.current); setToken('') } }

  const guard = <>
    {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label htmlFor={`${id}-website`}>Company website</label><input id={`${id}-website`} name="company_website" tabIndex={-1} autoComplete="off" defaultValue=""/></div>
    {turnstileSiteKey && <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setScriptReady(true)}/><div ref={holder}/></>}
  </>
  return { startedAt, token, guard, reset, needsToken: Boolean(turnstileSiteKey) }
}
