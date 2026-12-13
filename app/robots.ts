import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/reformas'

// Everything may be crawled; /gracias and /privacidad keep themselves out of results with their own noindex tag
// (a robots.txt block would stop search engines from seeing that tag).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
