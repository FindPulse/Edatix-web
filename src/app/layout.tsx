import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CtaBand, RouteFocus, StickyCheckBar } from '@/components/Chrome'
import ConsentBanner from '@/components/ConsentBanner'
import SiteProviders from '@/components/SiteProviders'
import { CONSENT_BANNER, FORMS_LIVE, GA_ID, TURNSTILE_SITE_KEY } from '@/lib/forms'
import { INDEXABLE, SITE_URL, socialImage } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Ecommerce Product Data Services | eDatix', template: '%s | eDatix' },
  description: 'eDatix is your ecommerce product data team. We check, fix, and manage catalogs, pricing, inventory, attributes, fitment, and images.',
  openGraph: { type: 'website', siteName: 'eDatix', images: [socialImage] },
  twitter: { card: 'summary_large_image', images: [socialImage.url] },
  // Previews and local builds are never indexed; only the Vercel production deployment is.
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
}

export const viewport: Viewport = { themeColor: '#1a1a19' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'eDatix', url: `${SITE_URL}/`, email: 'info@edatix.com', description: 'Product data operations for ecommerce stores.' },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'eDatix', publisher: { '@id': `${SITE_URL}/#organization` } },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper font-sans text-ink-900">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
        <SiteProviders formsLive={FORMS_LIVE} turnstileSiteKey={TURNSTILE_SITE_KEY} gaId={GA_ID} showBanner={CONSENT_BANNER}>
          {/* Shown until form delivery env vars are configured in Vercel. */}
          {!FORMS_LIVE && <p id="preview-notice" className="bg-teal-50 px-4 py-2 text-center text-sm text-teal-800">Preview site · Check, contact, and newsletter forms are not connected and do not submit or send email.</p>}
          <Header/>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
            <CtaBand/>
          </main>
          <Footer/>
          <StickyCheckBar/>
          <ConsentBanner/>
          <RouteFocus/>
        </SiteProviders>
      </body>
    </html>
  )
}
