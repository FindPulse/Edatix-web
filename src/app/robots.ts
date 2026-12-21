import type { MetadataRoute } from 'next'
import { INDEXABLE, SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // Vercel previews and local builds block all crawlers; only production is crawlable.
  if (!INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: '/free-checks/thank-you/' }, sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL }
}
