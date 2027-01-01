import type { MetadataRoute } from 'next'
import { event, placeholderPages } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/editions', '/editions/2027', ...Object.keys(placeholderPages).map((p) => `/${p}`)].map((path) => ({
    url: `${event.url}${path}`,
    changeFrequency: 'weekly',
  }))
}
