import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/reformas'
import { REFORMAS_SERVICES } from '@/lib/reformas-services'
import { ARTICLES } from '@/lib/blog'

// Every indexable page. /gracias and /privacidad are left out: they carry noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...REFORMAS_SERVICES.map(service => ({ url: `${SITE_URL}/${service.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE_URL}/mudanzas`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(ARTICLES[0].modified), changeFrequency: 'monthly', priority: 0.5 },
    ...ARTICLES.map(article => ({ url: `${SITE_URL}/blog/${article.slug}`, lastModified: new Date(article.modified), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]
}
