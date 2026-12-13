import type { Metadata, Viewport } from 'next'
import { Archivo, Figtree } from 'next/font/google'
import { Analytics, ConsentBanner, MetaPixel } from '@/components/consent'
import { SITE_URL } from '@/lib/reformas'
import './globals.css'

// Renovation site for Barcelona (Google Ads), moved out of the Urawise app. Always Spanish.

export const metadata: Metadata = {
  title: 'Reformas en Barcelona | Urawise',
  description: 'Reformas de pisos, villas y jardines en Barcelona y alrededores. Visita y presupuesto gratis y sin compromiso.',
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: 'UraWise', type: 'website', locale: 'es_ES' },
}

export const viewport: Viewport = { themeColor: '#2B3990', colorScheme: 'light', viewportFit: 'cover' }

// Self-hosted by Next.js and preloaded: headlines in Archivo with its width axis (expanded, 125), text in Figtree.
const display = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-display', display: 'swap' })
const body = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' })

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body><a className="skip-link" href="#contenido">Saltar al contenido</a>{children}<ConsentBanner /><Analytics /><MetaPixel /></body>
    </html>
  )
}
