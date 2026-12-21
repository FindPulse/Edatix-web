import type { MetadataRoute } from 'next'
import { SITE_URL, sitePages } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return sitePages.map(page => ({
    url: `${SITE_URL}${page.path}`,
    lastModified,
    changeFrequency: page.path === '/' ? 'weekly' : 'monthly',
    priority: page.path === '/' ? 1 : page.path.split('/').filter(Boolean).length === 1 ? 0.8 : 0.6,
  }))
}
