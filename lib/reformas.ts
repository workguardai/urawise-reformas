// Details for the renovation site at reformas.urawise.eu (renovation work in Barcelona, for Google Ads).
// Fill these in before the campaign goes live; empty values show a clearly marked placeholder on the page.

/** WhatsApp number in international format without "+" or spaces, e.g. "34600000000". */
export const REFORMAS_WHATSAPP = '351924673825'
/** Address for quote requests by email. */
export const REFORMAS_EMAIL = 'besasonos@gmail.com'
/** Phone number in international format without "+" or spaces, e.g. "34600000000". Empty: no phone links on the renovation
 * pages, and a visible [TELÉFONO] placeholder on /mudanzas. */
export const REFORMAS_PHONE: string = '34611314844'

/** Project photos, resized for the web, in /public/obras/ (originals: 3024×4032 phone photos). */
export type ProjectPhoto = { src: string; alt: string; tag: string; summary: string }
/** All 1050 × 1400 (3:4). "summary" only describes what the photo shows. */
export const REFORMAS_PHOTOS: ProjectPhoto[] = [
  { src: '/obras/cocina-acabados.jpg', alt: 'Cocina en fase de acabados', tag: 'Cocina', summary: 'Muebles montados y frente alicatado, antes de los últimos remates.' },
  { src: '/obras/porche-mosaico.jpg', alt: 'Porche y escalón alicatados con mosaico', tag: 'Alicatado', summary: 'Suelo y escalón del porche revestidos con mosaico.' },
  { src: '/obras/camino-piedra.jpg', alt: 'Camino de piedra natural en un jardín', tag: 'Jardín', summary: 'Camino de losas de piedra natural junto a la casa.' },
  { src: '/obras/escalones-adoquin.jpg', alt: 'Escalones de entrada con adoquines', tag: 'Pavimentación', summary: 'Escalones de entrada en adoquín, durante la colocación.' },
  { src: '/obras/habitacion-pintura.jpg', alt: 'Habitación preparada para pintar', tag: 'Pintura', summary: 'Paredes preparadas y suelo protegido antes de pintar.' },
]
/** Close-ups of materials from the same projects, used as tiles in the hero mosaic (decorative). */
export const REFORMAS_DETAILS = {
  greenTile: '/obras/detalle-azulejo-verde.jpg',
  mosaic: '/obras/detalle-mosaico.jpg',
  stone: '/obras/detalle-piedra.jpg',
  pavers: '/obras/detalle-adoquin.jpg',
}
/** Shown under the gallery, so visitors know where the photos come from. */
export const REFORMAS_GALLERY_NOTE = 'Trabajos anteriores, realizados fuera de Barcelona. Pronto añadiremos proyectos en Barcelona.'

export const REFORMAS_WHATSAPP_TEXT = 'Hola, me gustaría pedir presupuesto para una reforma en Barcelona.'
export const REFORMAS_EMAIL_SUBJECT = 'Presupuesto de reforma en Barcelona'

/**
 * Google Ads conversions for contact clicks ("AW-<conversion ID>/<conversion label>"), from Google Ads → Goals →
 * Conversions → the action → Tag setup → Google Tag Manager. An empty one is skipped; the GA4 events are sent either way.
 * Everything here is sent only after the visitor accepts cookies.
 */
export const REFORMAS_ADS_CONVERSIONS: Record<'whatsapp' | 'email' | 'form', string> = {
  whatsapp: 'AW-18368007697/gUKgCPGQnv8cEJGcxrZE',
  email: 'AW-18368007697/na8mCPSQnv8cEJGcxrZE',
  /** "Formulario reformas": counted on the thank-you page after a real form submission. */
  form: 'AW-18368007697/D6spCKyT75QdEJGcxrZE',
}

/** Who runs the renovation business, for the privacy policy. Empty values show a highlighted placeholder. */
export const REFORMAS_COMPANY = {
  /** The trading name. */
  name: 'Urawise',
  /** The sole trader's full legal name; leave empty to show only the trading name and NIF. */
  owner: '',
  /** Portuguese NIF (número de identificação fiscal) of the sole trader. */
  taxId: '335038131',
  /** Postal address. */
  address: 'Avda. Francesc Botey 51, Sant Adrià de Besòs (Barcelona)',
}

/** Where this site lives; used for canonical URLs, Open Graph, the sitemap and robots.txt. */
export const SITE_URL = 'https://reformas.urawise.eu'
/** The Urawise app (the main site), linked from "Sobre Urawise". */
export const APP_URL = 'https://www.urawise.eu'

/** Meta Pixel, also used by the Conversions API for the form's Lead. */
export const META_PIXEL_ID = '1561501742641489'
/** The visitor's cookie choice ("all" or "necessary"). "_v2" since Meta was added: an earlier "Accept" only covered Google. */
export const CONSENT_COOKIE = 'urawise_consent_v2'

/** The business as shown in structured data (JSON-LD). Empty values are left out until filled in. */
export const BUSINESS = {
  name: 'Urawise Reformas',
  /** Opening hours in schema.org form, e.g. ['Mo-Fr 08:00-18:00']. [HORARIO] */
  openingHours: [] as string[],
  /** Profile links: Facebook, Instagram, Google Business Profile. [REDES] */
  sameAs: [] as string[],
  areaServed: ['Barcelona', 'Barcelonès', 'Baix Llobregat', 'Vallès Occidental', 'Vallès Oriental', 'Maresme'],
}
