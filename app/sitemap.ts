import type { MetadataRoute } from 'next'
import { event, pages } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/editions', '/editions/2027', ...Object.keys(pages).map((p) => `/${p}`)].map((path) => ({
    url: `${event.url}${path}`,
    changeFrequency: 'weekly',
  }))
}
