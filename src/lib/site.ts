import type { Metadata } from 'next'
import { articles, glossary, tireTopics } from '@/content/siteContent'

/** Canonical host. Set NEXT_PUBLIC_BASE_URL in Vercel once the launch domain is confirmed. */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://edatix.com').replace(/\/+$/, '')
/** Only the Vercel production deployment may be indexed. Previews and local builds are noindex. */
export const INDEXABLE = process.env.VERCEL_ENV === 'production'

export type Destination = { name: string; path: string; detail?: string; icon?: string; flagship?: boolean }

export const checks = [
  ['Catalog Health Check', 'Find missing data, duplicates, broken images, and category gaps.', 'grid'],
  ['Pricing Health Check', 'Spot missing prices and compare-at errors.', 'price'],
  ['Attribute & Variant Consistency Check', 'Find mismatched sizes, colours, units, and options.', 'layout'],
  ['Product SEO Check', 'Review titles, meta descriptions, alt text, and schema.', 'search'],
  ['Stock Status Snapshot', 'See what’s live but unsellable.', 'box'],
] as const
export const platformNames = ['Shopify', 'WooCommerce', 'BigCommerce', 'Magento', 'Amazon', 'eBay Motors', 'Walmart', 'Google Merchant Center']
export const checkSlugs = ['catalog-health-check', 'pricing-health-check', 'attribute-variant-check', 'product-seo-check', 'stock-status-snapshot']

export const services: Destination[] = [
  ['Catalog Build & Management', 'catalog-management', 'Build, clean up, and maintain your catalog.'],
  ['Product Data Enrichment & Attributes', 'product-data-enrichment', 'Give every product complete, useful data.'],
  ['Pricing & MAP Management', 'pricing-management', 'Keep prices and policies aligned.'],
  ['Inventory & Stock Sync', 'inventory-management', 'Keep supplier and storefront stock in sync.'],
  ['Product Images & Media', 'product-image-services', 'Give every product the right images.'],
  ['Feeds & Marketplace Listings', 'product-feed-management', 'Prepare cleaner listings for every channel.'],
  ['Store Automation & Integrations', 'ecommerce-automation', 'Take repeat work out of your data operations.'],
].map(([name, slug, detail]) => ({ name, path: `/services/${slug}/`, detail }))
export const industries: Destination[] = [
  { name: 'Tires & Wheels', path: '/industries/tires-wheels/', detail: 'Fitment, ACES/PIES, MAP, and freight.', flagship: true },
  { name: 'Auto Parts & Accessories', path: '/industries/auto-parts/', detail: 'Year, make, model, and interchange.' },
  { name: 'Health & Supplements', path: '/industries/health-supplements/', detail: 'Ingredients, serving sizes, and variants.' },
  { name: 'Fashion & Apparel', path: '/industries/fashion-apparel/', detail: 'Size, colour, fit, and material.' },
  { name: 'Home & Furniture', path: '/industries/home-furniture/', detail: 'Dimensions, finishes, and freight classes.' },
]
export const platforms: Destination[] = [
  ['Shopify', 'shopify'], ['WooCommerce', 'woocommerce'], ['BigCommerce', 'bigcommerce'], ['Magento', 'magento'],
  ['Amazon', 'amazon'], ['eBay & eBay Motors', 'ebay'], ['Walmart Marketplace', 'walmart'], ['Google Merchant Center', 'google-merchant-center'],
].map(([name, slug]) => ({ name, path: `/platforms/${slug}/` }))
export const checkLinks: Destination[] = checks.map(([name, detail, icon], index) => ({ name, detail, icon, path: `/free-checks/${checkSlugs[index]}/` }))
export const [catalog] = checkLinks
export const sampleReport = { name: 'Sample report', path: '/free-checks/sample-report/' }
export const walkthrough = { name: 'Book a walkthrough', path: '/contact/' }
export const dataStandard = { name: 'Data Health Standard', path: '/data-health-standard/' }
export const results = { name: 'Results', path: '/results/' }
export const about = { name: 'About', path: '/about/' }
export const blog = { name: 'Blog', path: '/resources/' }
export const newsletter = { name: 'Newsletter', path: '#data-health-brief' }
export const company = [about, { name: 'How We Work', path: '/how-we-work/' }, results, dataStandard, blog, { name: 'Contact', path: '/contact/' }]
export type NavGroup = { id: string; label: string; links: Destination[]; hub: Destination }
export const groups: NavGroup[] = [
  { id: 'checks', label: 'Free Checks', links: checkLinks, hub: { name: 'Explore all checks', path: '/free-checks/' } },
  { id: 'services', label: 'Services', links: services, hub: { name: 'Explore all services', path: '/services/' } },
  { id: 'industries', label: 'Industries', links: industries, hub: { name: 'Explore all industries', path: '/industries/' } },
  { id: 'platforms', label: 'Platforms', links: platforms, hub: { name: 'Explore all platforms', path: '/platforms/' } },
  { id: 'resources', label: 'Resources', links: [blog, { name: 'Guides', path: '/resources/guides/' }, { name: 'Glossary', path: '/glossary/' }, dataStandard, { name: 'Wheel visualizer', path: '/industries/tires-wheels/wheel-visualizer/', detail: 'Free tool · See wheels on a vehicle.' }, { name: 'Fitment chatbot', path: '/industries/tires-wheels/fitment-chatbot/', detail: 'Free tool · Ask what fits.' }, newsletter], hub: blog },
]
export const desktopNav: (NavGroup | Destination)[] = [groups[0], groups[1], groups[2], groups[3], results, groups[4], about]

export const home = { name: 'Home', path: '/' }
export const thankYou = { name: 'Check confirmation', path: '/free-checks/thank-you/' }
export const caseStudy = { name: 'Regional tire retailer', path: '/results/regional-tire-retailer/' }
export const trustPages = [
  { name: 'Privacy Policy', path: '/privacy/' },
  { name: 'Terms of Use', path: '/terms/' },
  { name: 'Data Handling', path: '/data-handling/' },
]
export const guideIndex = groups[4].links[1]
export const glossaryIndex = groups[4].links[2]
export const guideLinks: Destination[] = articles.map(({ title, slug, summary }) => ({ name: title, path: `/resources/guides/${slug}/`, detail: summary }))
export const glossaryLinks: Destination[] = glossary.map(([slug, name, detail]) => ({ name, path: `/glossary/${slug}/`, detail }))
export const tireLinks: Destination[] = tireTopics.map(([slug, name, detail]) => ({ name, path: `${industries[0].path}${slug}/`, detail }))

/** Every indexable page, used for the sitemap. The check confirmation page is deliberately excluded (noindex). */
export const sitePages: Destination[] = [
  home, ...checkLinks, ...services, ...industries, ...platforms, ...groups.slice(0, 4).map(group => group.hub),
  ...company, guideIndex, glossaryIndex, ...trustPages, ...guideLinks, ...glossaryLinks, ...tireLinks, sampleReport, caseStudy,
]

export const slugOf = (item: Destination) => item.path.split('/').filter(Boolean).at(-1) ?? ''
export const split = (list: string) => list.split('|')
export const normalizeStore = (value: string) => {
  const trimmed = value.trim()
  return trimmed && !trimmed.includes('://') ? `https://${trimmed}` : trimmed
}
export const checkHref = (store = '') => `${catalog.path}${store ? `?store=${encodeURIComponent(store)}` : ''}`

/** 1200×630 card used when any page is shared (LinkedIn, WhatsApp, Slack, email). */
export const socialImage = { url: '/edatix-social.png', width: 1200, height: 630, alt: 'eDatix — Your store runs on product data. We keep it healthy.' }

/** Per-page metadata with a self-referencing canonical URL. */
export function pageMeta(path: string, title: string, description: string, options: { noindex?: boolean; absoluteTitle?: boolean } = {}): Metadata {
  const cleanTitle = title.replace(/\.$/, '')
  return {
    title: options.absoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'eDatix', title: cleanTitle, description, url: path, images: [socialImage] },
    twitter: { card: 'summary_large_image', title: cleanTitle, description, images: [socialImage.url] },
    ...(options.noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
