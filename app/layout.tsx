import type { Metadata, Viewport } from 'next'
import { Archivo, Figtree } from 'next/font/google'
import { Analytics, ConsentBanner, MetaPixel } from '@/components/consent'
import { SITE_URL } from '@/lib/reformas'
import { businessJsonLd } from '@/lib/seo'
import { JsonLd } from '@/app/json-ld'
import './globals.css'

// Renovation site for Barcelona (Google Ads), moved out of the Urawise app. Always Spanish.

export const metadata: Metadata = {
  title: 'Reformas en Barcelona | Urawise',
  description: 'Reformas de pisos, villas y jardines en Barcelona y alrededores. Visita y presupuesto gratis y sin compromiso.',
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: 'Urawise Reformas', type: 'website', locale: 'es_ES' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#2B3990', colorScheme: 'light', viewportFit: 'cover' }

// Self-hosted by Next.js and preloaded: headlines in Archivo with its width axis (expanded, 125), text in Figtree.
// Only the Latin subset (covers Spanish and Catalan), to keep the preloaded files small.
const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display', display: 'swap' })
const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body><a className="skip-link" href="#contenido">Saltar al contenido</a>{children}<ConsentBanner /><Analytics /><MetaPixel /><JsonLd data={businessJsonLd()} /></body>
    </html>
  )
}
