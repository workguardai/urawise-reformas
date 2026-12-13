import type { CSSProperties, ReactNode } from 'react'
import Image from 'next/image'
import { CookieSettingsLink } from '@/components/consent'
import { REFORMAS_DETAILS, REFORMAS_GALLERY_NOTE, REFORMAS_PHOTOS, SITE_URL, type ProjectPhoto } from '@/lib/reformas'
import { cardPhoto, REFORMAS_SERVICES, type ReformasService } from '@/lib/reformas-services'
import { AppLink, ContactInline, ContactLinks } from '@/app/contact-buttons'
import { LeadForm } from '@/app/lead-form'
import { SiteNav } from '@/app/site-nav'
import { Tabs, type Tab } from '@/app/tabs'
import { JsonLd } from '@/app/json-ld'
import type { WORK_TYPES } from '@/lib/leads'

// Pieces shared by all pages: a cobalt-blue top band (header + hero), white sections with big uppercase headlines,
// sky-blue photo frames, and one orange highlight per hero.

export const Check = () => <svg className="check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4 6.6 11.3 12.6 4.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
export const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>

/** A small label above a section headline. */
export const Kicker = ({ children }: { children: ReactNode }) => <p className="kicker">{children}</p>

export type Crumb = { name: string; href: string }

/** Visible breadcrumbs plus their BreadcrumbList. The last item is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <>
    <nav className="breadcrumbs" aria-label="Ruta de navegación"><ol>
      {items.map((item, index) => <li key={item.href}>{index < items.length - 1 ? <a href={item.href}>{item.name}</a> : <span aria-current="page">{item.name}</span>}</li>)}
    </ol></nav>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${SITE_URL}${item.href === '/' ? '/' : item.href}` })) }} />
  </>
}

/** The blue band at the top of every page: header, then the hero (or just the header on legal pages). */
export function TopBand({ children, formHref, compact = false }: { children?: ReactNode; formHref?: string; compact?: boolean }) {
  return <div className={`top-band${compact ? ' is-compact' : ''}`}>
    <SiteNav formHref={formHref} />
    {children}
  </div>
}

/** Right-aligned uppercase headline, one short paragraph, one pill button; contact links and facts underneath. */
export function Hero({ title, lead, breadcrumbs, cta = { href: '#presupuesto', label: 'Pide presupuesto' }, facts = ['Visita gratis', 'Presupuesto claro antes de empezar', 'Sin compromiso'], contact = <ContactInline /> }:
  { title: string; lead: ReactNode; breadcrumbs?: Crumb[]; cta?: { href: string; label: string }; facts?: string[]; contact?: ReactNode }) {
  // The headline is sized so its longest word always fits on one line (no hyphenation, no overflow).
  const longest = Math.max(...title.split(/\s+/).map(word => word.length))
  return <section className="hero">
    {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
    <h1 style={{ '--longest': longest } as CSSProperties}>{title}</h1>
    <div className="hero-body">
      <p className="hero-lead">{lead}</p>
      <a className="pill-cta" href={cta.href}>{cta.label}<Arrow /></a>
      {contact}
      <ul className="hero-facts">{facts.map(fact => <li key={fact}><Check />{fact}</li>)}</ul>
    </div>
  </section>
}

/** The orange highlight: one figure or word per hero, on dark blue only. */
export const Highlight = ({ children }: { children: ReactNode }) => <strong className="highlight">{children}</strong>

export function QuoteSection({ workType = '' }: { workType?: (typeof WORK_TYPES)[number] | '' }) {
  return <section className="section quote-section" id="presupuesto" aria-labelledby="presupuesto-titulo">
    <div className="quote-intro">
      <Kicker>Presupuesto</Kicker>
      <h2 id="presupuesto-titulo">Pide tu presupuesto</h2>
      <p className="lead">Cuéntanos qué quieres reformar y te contactamos para acordar una visita. <strong>La visita y el presupuesto son gratis y sin compromiso.</strong></p>
      <ul className="check-list">{['Visitamos la vivienda', 'Presupuesto claro y detallado', 'Sin compromiso'].map(item => <li key={item}><Check />{item}</li>)}</ul>
    </div>
    <div className="form-card"><LeadForm defaultWorkType={workType} /></div>
  </section>
}

/** A photo in the sky-blue frame with a thin white outer line, optionally with pill tags on it. */
export function Framed({ src, alt, tags = [], sizes, priority = false }: { src: string; alt: string; tags?: string[]; sizes: string; priority?: boolean }) {
  return <div className="frame">
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
    {tags.length > 0 && <span className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</span>}
  </div>
}

/** Service cards; the moving service is the last card unless left out. */
export function ServiceCards({ services, moving = true }: { services: ReformasService[]; moving?: boolean }) {
  return <ul className="service-cards">
    {services.map(service => {
      const photo = cardPhoto(service)
      return <li key={service.slug}><a href={`/${service.slug}`}>
        {photo ? <Framed src={photo.src} alt="" sizes="(max-width: 700px) 100vw, 33vw" /> : <span className="frame is-pattern" aria-hidden="true"><b>{String(REFORMAS_SERVICES.indexOf(service) + 1).padStart(2, '0')}</b></span>}
        <h3>{service.card.title}</h3><p>{service.card.body}</p><span className="more">Ver más <Arrow /></span>
      </a></li>
    })}
    {moving && <li><a href="/mudanzas">
      <span className="frame is-pattern is-moving" aria-hidden="true"><BoxIcon /></span>
      <h3>Mudanzas</h3><p>Embalaje, carga, desmontaje y montaje de muebles, y pintura o reparaciones antes de entregar las llaves.</p><span className="more">Ver mudanzas <Arrow /></span>
    </a></li>}
  </ul>
}

const BoxIcon = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 15 24 6l18 9v18L24 42 6 33Z M6 15l18 9 18-9 M24 24v18 M15 10.5l18 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /></svg>

/** Project photos on dark blue: framed, tagged, staggered in two columns on desktop. */
export function ProjectsSection({ photos, title = 'Proyectos' }: { photos: ProjectPhoto[]; title?: string }) {
  if (photos.length === 0) return null
  return <section className="section is-blue" id="proyectos" aria-labelledby="proyectos-titulo">
    <Kicker>Obras</Kicker>
    <h2 id="proyectos-titulo">{title}</h2>
    <ul className="project-cards">{photos.map(photo => <li key={photo.src}>
      <Framed src={photo.src} alt={photo.alt} tags={[photo.tag]} sizes="(max-width: 700px) 100vw, 45vw" />
      <h3>{photo.alt}</h3><p>{photo.summary}</p>
    </li>)}</ul>
    <p className="note">{REFORMAS_GALLERY_NOTE}</p>
  </section>
}

/** How we work, as tabs. Only what we already promise elsewhere on the site. */
export const PROCESS: Tab[] = [
  { label: 'Contacto', title: 'Nos cuentas qué quieres reformar', items: ['Escríbenos por WhatsApp, por email o con el formulario.', 'Si quieres, mándanos fotos de la vivienda o de lo que quieres cambiar.'] },
  { label: 'Visita', title: 'Visitamos la vivienda', items: ['Gratis y sin compromiso.', 'Vemos contigo qué necesitas y cómo quieres que quede.'] },
  { label: 'Presupuesto', title: 'Presupuesto claro antes de empezar', items: ['Detallado: sabes desde el principio qué se hace y cuánto cuesta.', 'Cada obra es distinta: lo que vemos en la visita queda en el presupuesto.'] },
  { label: 'Obra', title: 'Hacemos la obra según lo acordado', items: ['Te mantenemos informado en cada fase.', 'Si quieres, sigues la obra en la app Urawise, con fotos de cada fase (opcional).'] },
]

export function ProcessSection() {
  return <section className="section" aria-labelledby="como-trabajamos">
    <Kicker>El proceso</Kicker>
    <h2 id="como-trabajamos">Cómo trabajamos</h2>
    <Tabs tabs={PROCESS} label="Cómo trabajamos" />
  </section>
}

/** An illustration of a renovation followed in the Urawise app (an example, not a real project). */
export function PhoneMockup() {
  return <figure className="phone-wrap">
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <p className="phone-top"><span>URAWISE</span><span>Ejemplo</span></p>
        <p className="phone-title">Reforma de baño</p>
        <p className="phone-chip"><Check />Acuerdo aprobado por ambos</p>
        <ol className="phone-phases">
          <li className="is-done">Desmontaje</li>
          <li className="is-done">Fontanería y electricidad</li>
          <li className="is-now">Alicatado <em>en curso</em></li>
          <li>Montaje</li>
        </ol>
        <div className="phone-photos">{[REFORMAS_DETAILS.mosaic, REFORMAS_DETAILS.greenTile, REFORMAS_PHOTOS[4].src].map(src => <Image key={src} src={src} alt="" width={160} height={160} sizes="80px" />)}</div>
        <div className="phone-change"><small>Cambio propuesto</small><strong>Enchufe adicional</strong><span>Pendiente de tu aprobación</span><p><b>Aprobar</b><i>Comentar</i></p></div>
      </div>
    </div>
    <figcaption>Ejemplo de cómo se sigue una obra en la app Urawise.</figcaption>
  </figure>
}

/** For visitors who already have a renovation company, and for renovation companies: the app keeps both sides on the same page. */
export function AppSection() {
  return <section className="section is-grey" aria-labelledby="app-urawise">
    <Kicker>Para todos</Kicker>
    <h2 id="app-urawise">La app Urawise</h2>
    <p className="lead">¿Ya trabajas con una empresa de reformas, o tienes una? Con la app Urawise, propietario y empresa acuerdan la obra por escrito, siguen cada fase con fotos y aprueban los cambios antes de hacerlos.</p>
    <ul className="app-cards">
      <li><h3>Para propietarios</h3><p>Gratis, siempre. Invita a la empresa con la que ya trabajas y aprueba cada cambio antes de que afecte al precio.</p><AppLink audience="homeowners">Conoce la app para propietarios <Arrow /></AppLink></li>
      <li className="is-dark"><h3>Para empresas de reformas</h3><p>Tu primer proyecto activo es gratis. Actualiza el avance desde el móvil y consigue por escrito la aprobación de los trabajos extra.</p><AppLink audience="contractors">Conoce la app para empresas <Arrow /></AppLink></li>
    </ul>
  </section>
}

/** On the renovation pages: the moving service and the December moving guide. */
export function MovingTeaser() {
  return <section className="section is-deep moving-teaser" aria-labelledby="mudanza-teaser">
    <h2 id="mudanza-teaser">¿Reformas antes de mudarte? Lo hacemos nosotros</h2>
    <p className="lead">También hacemos mudanzas en Barcelona: embalaje, carga y descarga, desmontaje y montaje de muebles. Y si hay que pintar o arreglar el piso antes de entregar las llaves, lo hacemos el mismo equipo.</p>
    <p className="teaser-links"><a className="pill-cta is-light" href="/mudanzas">Mudanzas en Barcelona<Arrow /></a><a className="text-link is-light" href="/blog/mudanza-diciembre-barcelona">Guía: mudarse en diciembre en Barcelona</a></p>
  </section>
}

export function SiteFooter() {
  return <footer className="site-footer" id="contacto">
    <div className="footer-grid">
      <div>
        <p className="site-logo">URAWISE <span>REFORMAS</span></p>
        <p className="footer-tagline">Reformas y mudanzas en Barcelona y alrededores.</p>
      </div>
      <nav aria-label="Servicios"><p className="footer-title">Servicios</p><ul>
        {REFORMAS_SERVICES.map(service => <li key={service.slug}><a href={`/${service.slug}`}>{service.card.title}</a></li>)}
        <li><a href="/mudanzas">Mudanzas en Barcelona</a></li>
      </ul></nav>
      <nav aria-label="Guías"><p className="footer-title">Guías</p><ul>
        <li><a href="/blog/mudanza-diciembre-barcelona">Mudarse en diciembre en Barcelona</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul></nav>
      <div><p className="footer-title">Contacto</p><ContactLinks /></div>
    </div>
    <p className="footer-legal"><a href="/">Reformas en Barcelona</a> · <a href="/privacidad">Política de privacidad</a> · <CookieSettingsLink label="Configuración de cookies" /></p>
  </footer>
}
