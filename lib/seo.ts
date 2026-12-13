import type { Metadata } from 'next'
import { BUSINESS, REFORMAS_COMPANY, REFORMAS_EMAIL, REFORMAS_PHONE, SITE_URL } from '@/lib/reformas'

// Page metadata (title, description, canonical, Open Graph, Twitter) and the business's structured data.

type PageMeta = {
  /** Max 60 characters; used as is (no suffix added). */
  title: string
  /** Max 155 characters. */
  description: string
  /** e.g. '/mudanzas' */
  path: string
  /** For social shares, if different from the title. */
  shareTitle?: string
  /** A route's opengraph-image, e.g. '/mudanzas/opengraph-image'. */
  image?: string
  article?: { published: string; modified: string }
  noindex?: boolean
}

export function pageMetadata({ title, description, path, shareTitle = title, image = '/opengraph-image', article, noindex = false }: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`
  const images = [{ url: image, width: 1200, height: 630, alt: shareTitle }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle, description, url, siteName: BUSINESS.name, locale: 'es_ES', images,
      ...(article ? { type: 'article', publishedTime: article.published, modifiedTime: article.modified } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [image] },
    ...(noindex ? { robots: { index: false } } : {}),
  }
}

export const BUSINESS_ID = `${SITE_URL}/#empresa`

/** The business as schema.org HomeAndConstructionBusiness. Empty settings (phone, hours, profiles) are left out. */
export function businessJsonLd() {
  const [street, rest = ''] = REFORMAS_COMPANY.address.split(/,\s*/)
  const locality = rest.replace(/\s*\(.*\)$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/opengraph-image`,
    logo: `${SITE_URL}/icon.png`,
    description: 'Reformas de pisos, villas y jardines, y mudanzas, en Barcelona y alrededores.',
    ...(REFORMAS_EMAIL ? { email: REFORMAS_EMAIL } : {}),
    ...(REFORMAS_PHONE ? { telephone: `+${REFORMAS_PHONE}` } : {}),
    ...(street ? { address: { '@type': 'PostalAddress', streetAddress: street, ...(locality ? { addressLocality: locality } : {}), addressRegion: 'Barcelona', addressCountry: 'ES' } } : {}),
    areaServed: BUSINESS.areaServed.map(name => ({ '@type': 'AdministrativeArea', name })),
    ...(BUSINESS.openingHours.length ? { openingHours: BUSINESS.openingHours } : {}),
    ...(BUSINESS.sameAs.length ? { sameAs: BUSINESS.sameAs } : {}),
  }
}

/** One service the business offers. */
export function serviceJsonLd({ name, description, path, serviceType }: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@context': 'https://schema.org', '@type': 'Service', name, description, serviceType, url: `${SITE_URL}${path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: BUSINESS.areaServed.map(area => ({ '@type': 'AdministrativeArea', name: area })),
  }
}
