'use client'

import Script from 'next/script'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

export type Consent = 'granted' | 'denied' | null
type Site = { formsLive: boolean; turnstileSiteKey: string; consent: Consent; bannerOpen: boolean; setConsent: (value: Exclude<Consent, null>) => void; openSettings: () => void }

const SiteContext = createContext<Site>({ formsLive: false, turnstileSiteKey: '', consent: null, bannerOpen: false, setConsent: () => {}, openSettings: () => {} })
export const useSite = () => useContext(SiteContext)

const KEY = 'edatix-consent'
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

/** Send a GA4 event. A no-op until the visitor has accepted analytics and GA has loaded. */
export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', event, params)
}

function clearGaCookies() {
  const host = window.location.hostname.split('.').slice(-2).join('.')
  document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(name => name === '_ga' || name.startsWith('_ga_')).forEach(name => {
    for (const domain of ['', `; domain=.${host}`]) document.cookie = `${name}=; Max-Age=0; path=/${domain}`
  })
}

export default function SiteProviders({ formsLive, turnstileSiteKey, gaId, showBanner, children }: { formsLive: boolean; turnstileSiteKey: string; gaId: string; showBanner: boolean; children: React.ReactNode }) {
  const [consent, setConsentState] = useState<Consent>(null)
  const [ready, setReady] = useState(false)
  const [settings, setSettings] = useState(false)
  const wasGranted = useRef(false)

  useEffect(() => {
    let stored: Consent = null
    try { const value = localStorage.getItem(KEY); if (value === 'granted' || value === 'denied') stored = value } catch { /* storage blocked */ }
    setConsentState(stored) // eslint-disable-line react-hooks/set-state-in-effect
    setReady(true)
  }, [])

  const setConsent = useCallback((value: Exclude<Consent, null>) => {
    try { localStorage.setItem(KEY, value) } catch { /* storage blocked */ }
    if (value === 'denied') {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      clearGaCookies()
    } else {
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    }
    if (value === 'denied' && wasGranted.current) window.location.reload() // fully unload GA after withdrawing consent
    wasGranted.current = value === 'granted'
    setConsentState(value)
    setSettings(false)
  }, [])
  useEffect(() => { wasGranted.current = consent === 'granted' }, [consent])
  const openSettings = useCallback(() => setSettings(true), [])

  const bannerOpen = showBanner && ready && (consent === null || settings)
  const loadGa = Boolean(gaId) && consent === 'granted'

  return <SiteContext.Provider value={{ formsLive, turnstileSiteKey, consent, bannerOpen, setConsent, openSettings }}>
    {children}
    {loadGa && <>
      <Script id="ga-consent" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${gaId.replace(/[^\w-]/g, '')}',{anonymize_ip:true});`}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive"/>
    </>}
  </SiteContext.Provider>
}
